"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodosService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const todo_schema_1 = require("./schemas/todo.schema");
const cursor_1 = require("../common/pagination/cursor");
let TodosService = class TodosService {
    constructor(todoModel) {
        this.todoModel = todoModel;
    }
    async create(userId, input) {
        return this.todoModel.create({ ...input, userId });
    }
    async findById(id) {
        const todo = await this.todoModel.findById(id).exec();
        if (!todo)
            throw new common_1.NotFoundException('Todo not found');
        return todo;
    }
    async update(user, id, input) {
        const todo = await this.findById(id);
        if (user.role !== 'ADMIN' && String(todo.userId) !== user.userId) {
            throw new common_1.ForbiddenException("Cannot update others' todos");
        }
        Object.assign(todo, input);
        await todo.save();
        return todo;
    }
    async delete(user, id) {
        const todo = await this.findById(id);
        if (user.role !== 'ADMIN' && String(todo.userId) !== user.userId) {
            throw new common_1.ForbiddenException("Cannot delete others' todos");
        }
        await todo.deleteOne();
        return true;
    }
    async toggleComplete(user, id) {
        const todo = await this.findById(id);
        if (user.role !== 'ADMIN' && String(todo.userId) !== user.userId) {
            throw new common_1.ForbiddenException("Cannot update others' todos");
        }
        todo.isCompleted = !todo.isCompleted;
        await todo.save();
        return todo;
    }
    async query(user, filter, sort, limit = 20, offset = 0) {
        const q = {};
        if (user.role !== 'ADMIN')
            q.userId = user.userId;
        if ((filter === null || filter === void 0 ? void 0 : filter.isCompleted) !== undefined)
            q.isCompleted = filter.isCompleted;
        if (filter === null || filter === void 0 ? void 0 : filter.priority)
            q.priority = filter.priority;
        if ((filter === null || filter === void 0 ? void 0 : filter.dueDateFrom) || (filter === null || filter === void 0 ? void 0 : filter.dueDateTo)) {
            q.dueDate = {};
            if (filter.dueDateFrom)
                q.dueDate.$gte = filter.dueDateFrom;
            if (filter.dueDateTo)
                q.dueDate.$lte = filter.dueDateTo;
        }
        if (filter === null || filter === void 0 ? void 0 : filter.search)
            q.$text = { $search: filter.search };
        const sortObj = {};
        if (sort) {
            const fieldMap = {
                CREATED_AT: 'createdAt',
                DUE_DATE: 'dueDate',
                PRIORITY: 'priority',
                TITLE: 'title',
            };
            sortObj[fieldMap[sort.field]] = sort.direction === 'ASC' ? 1 : -1;
            sortObj['_id'] = sort.direction === 'ASC' ? 1 : -1;
        }
        else {
            sortObj['createdAt'] = -1;
            sortObj['_id'] = -1;
        }
        if (filter === null || filter === void 0 ? void 0 : filter.after) {
            const { date, id } = (0, cursor_1.decodeCursor)(filter.after);
            q.$or = [{ createdAt: { $lt: date } }, { createdAt: date, _id: { $lt: id } }];
            offset = 0;
        }
        const capped = Math.min(100, limit);
        const nodes = await this.todoModel.find(q).sort(sortObj).skip(offset).limit(capped).exec();
        const totalCount = await this.todoModel.countDocuments(q);
        const hasNextPage = nodes.length === capped;
        const edges = nodes.map(n => ({ node: n, cursor: (0, cursor_1.encodeCursor)(n.createdAt, String(n._id)) }));
        return { nodes, totalCount, hasNextPage, edges };
    }
    async stats(user) {
        const match = {};
        if (user.role !== 'ADMIN')
            match.userId = user.userId;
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
            if (s._id === true)
                totals.completed = s.count;
            else
                totals.pending = s.count;
        }
        for (const p of byPriority) {
            const key = String(p._id || '').toLowerCase();
            if (key in totals)
                totals[key] = p.count;
        }
        return totals;
    }
};
exports.TodosService = TodosService;
exports.TodosService = TodosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(todo_schema_1.Todo.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TodosService);
//# sourceMappingURL=todos.service.js.map