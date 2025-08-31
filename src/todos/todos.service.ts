import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, FilterQuery } from 'mongoose';
import { Todo, TodoDocument } from './schemas/todo.schema';
import { CreateTodoInput } from './dto/create-todo.input';
import { UpdateTodoInput } from './dto/update-todo.input';
import { TodoFilter } from './dto/todo-filter.input';
import { TodoSort, TodoSortField } from './dto/todo-sort.input';
import { encodeCursor, decodeCursor } from '../common/pagination/cursor';

@Injectable()
export class TodosService {
  constructor(@InjectModel(Todo.name) private readonly todoModel: Model<TodoDocument>) {}

  async create(userId: string, input: CreateTodoInput) {
    return this.todoModel.create({ ...input, userId });
  }

  async findById(id: string) {
    const todo = await this.todoModel.findById(id).exec();
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(user: any, id: string, input: UpdateTodoInput) {
    const todo = await this.findById(id);
    if (user.role !== 'ADMIN' && String(todo.userId) !== user.userId) {
      throw new ForbiddenException("Cannot update others' todos");
    }
    Object.assign(todo, input);
    await todo.save();
    return todo;
  }

  async delete(user: any, id: string) {
    const todo = await this.findById(id);
    if (user.role !== 'ADMIN' && String(todo.userId) !== user.userId) {
      throw new ForbiddenException("Cannot delete others' todos");
    }
    await todo.deleteOne();
    return true;
  }

  async toggleComplete(user: any, id: string) {
    const todo = await this.findById(id);
    if (user.role !== 'ADMIN' && String(todo.userId) !== user.userId) {
      throw new ForbiddenException("Cannot update others' todos");
    }
    todo.isCompleted = !todo.isCompleted;
    await todo.save();
    return todo;
  }

  async query(user: any, filter: TodoFilter | undefined, sort: TodoSort | undefined, limit = 20, offset = 0) {
    const q: FilterQuery<TodoDocument> = {};

    // Scope by user (unless ADMIN)
    if (user.role !== 'ADMIN') q.userId = user.userId;

    // Filters
    if (filter?.isCompleted !== undefined) q.isCompleted = filter.isCompleted;
    if (filter?.priority) q.priority = filter.priority;
    if (filter?.dueDateFrom || filter?.dueDateTo) {
      q.dueDate = {};
      if (filter.dueDateFrom) (q.dueDate as any).$gte = filter.dueDateFrom;
      if (filter.dueDateTo) (q.dueDate as any).$lte = filter.dueDateTo;
    }
    if (filter?.search) q.$text = { $search: filter.search };

    // Sort
    const sortObj: Record<string, 1 | -1> = {};
    if (sort) {
      const fieldMap: Record<TodoSortField, string> = {
        CREATED_AT: 'createdAt',
        DUE_DATE: 'dueDate',
        PRIORITY: 'priority',
        TITLE: 'title',
      };
      sortObj[fieldMap[sort.field]] = sort.direction === 'ASC' ? 1 : -1;
      sortObj['_id'] = sort.direction === 'ASC' ? 1 : -1; // tie-breaker
    } else {
      sortObj['createdAt'] = -1;
      sortObj['_id'] = -1;
    }

    // Cursor (after)
    if (filter?.after) {
      const { date, id } = decodeCursor(filter.after);
      q.$or = [{ createdAt: { $lt: date } }, { createdAt: date, _id: { $lt: id } }];
      offset = 0; // ignore offset when using cursor
    }

    const capped = Math.min(100, limit);
    const nodes = await this.todoModel.find(q).sort(sortObj).skip(offset).limit(capped).exec();
    const totalCount = await this.todoModel.countDocuments(q);
    const hasNextPage = nodes.length === capped;

    // Edges with cursors (in case you want to expose later)
    const edges = nodes.map(n => ({ node: n, cursor: encodeCursor(n.createdAt as any, String(n._id)) }));
    return { nodes, totalCount, hasNextPage, edges };
  }

  async stats(user: any) {
    const match: any = {};
    if (user.role !== 'ADMIN') match.userId = user.userId;

    const [byStatus, byPriority] = await Promise.all([
      this.todoModel.aggregate([
        { $match: match },
        { $group: { _id: '$isCompleted', count: { $sum: 1 } } }
      ]),
      this.todoModel.aggregate([
        { $match: match },
        { $group: { _id: '$priority', count: { $sum: 1 } } }
      ])
    ]);

    const totals = { total: 0, completed: 0, pending: 0, low: 0, medium: 0, high: 0 };
    totals.total = (byStatus.reduce((a, b) => a + b.count, 0)) || 0;
    for (const s of byStatus) {
      if (s._id === true) totals.completed = s.count;
      else totals.pending = s.count;
    }
    for (const p of byPriority) {
      const key = String(p._id || '').toLowerCase();
      if ((key as any) in totals) (totals as any)[key] = p.count;
    }
    return totals;
  }
}
