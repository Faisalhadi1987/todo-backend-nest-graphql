import { Args, Context, Int, Mutation, Query, Resolver, Subscription } from '@nestjs/graphql';
import { UseGuards, Inject } from '@nestjs/common';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { TodosService } from './todos.service';
import { TodoModel } from './models/todo.model';
import { CreateTodoInput } from './dto/create-todo.input';
import { UpdateTodoInput } from './dto/update-todo.input';
import { TodoFilter } from './dto/todo-filter.input';
import { TodoSort } from './dto/todo-sort.input';
import { PUBSUB } from '../pubsub/pubsub.module';
import { PubSub } from 'graphql-subscriptions';
import { Field, ObjectType } from '@nestjs/graphql';
import { TodoStats } from './models/todo-stats.model';

@ObjectType()
class TodoConnection {
  @Field(() => [TodoModel]) nodes!: TodoModel[];
  @Field(() => Int) totalCount!: number;
  @Field() hasNextPage!: boolean;
}

@Resolver(() => TodoModel)
export class TodosResolver {
  constructor(
    private readonly todosService: TodosService, // <-- renamed
    @Inject(PUBSUB) private readonly pubsub: PubSub,
  ) {}

  @UseGuards(GqlAuthGuard)
  @Query(() => TodoConnection)
  async todos(
    @CurrentUser() user: any,
    @Args('filter', { nullable: true }) filter?: TodoFilter,
    @Args('sort', { nullable: true }) sort?: TodoSort,
    @Args('limit', { type: () => Int, nullable: true }) limit = 20,
    @Args('offset', { type: () => Int, nullable: true }) offset = 0,
  ) {
    const res = await this.todosService.query(user, filter, sort, limit, offset);
    return { nodes: res.nodes, totalCount: res.totalCount, hasNextPage: res.hasNextPage };
  }

  @UseGuards(GqlAuthGuard)
  @Query(() => TodoModel)
  todo(@Args('id') id: string) {
    return this.todosService.findById(id);
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => TodoModel)
  async createTodo(
    @CurrentUser() user: any,
    @Args('input') input: CreateTodoInput,
  ) {
    const todo = await this.todosService.create(user.userId, input);
    await this.pubsub.publish('todoAdded', { todoAdded: todo, userId: user.userId });
    return todo;
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => TodoModel)
  async updateTodo(
    @CurrentUser() user: any,
    @Args('id') id: string,
    @Args('input') input: UpdateTodoInput,
  ) {
    const todo = await this.todosService.update(user, id, input);
    await this.pubsub.publish('todoUpdated', { todoUpdated: todo, userId: String(todo.userId) });
    return todo;
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Boolean)
  async deleteTodo(@CurrentUser() user: any, @Args('id') id: string) {
    const before = await this.todosService.findById(id);
    const ok = await this.todosService.delete(user, id);
    if (ok) {
      await this.pubsub.publish('todoDeleted', { todoDeleted: id, userId: String(before.userId) });
    }
    return ok;
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => TodoModel)
  async toggleTodoComplete(@CurrentUser() user: any, @Args('id') id: string) {
    const todo = await this.todosService.toggleComplete(user, id);
    await this.pubsub.publish('todoUpdated', { todoUpdated: todo, userId: String(todo.userId) });
    return todo;
  }

  @UseGuards(GqlAuthGuard)
  @Query(() => TodoStats)
  todoStats(@CurrentUser() user: any) {
    return this.todosService.stats(user);
  }

  @Subscription(() => TodoModel, {
    filter: (payload: any, _variables: any, context: any) => {
      const currentUserId = context?.connectionParams?.userId || context?.req?.user?.userId;
      return payload.userId === currentUserId;
    },
    resolve: (value: any) => value.todoAdded,
  })
  todoAdded(@Context() _ctx: any) {
    return this.pubsub.asyncIterator('todoAdded');
  }

  @Subscription(() => TodoModel, {
    filter: (payload: any, _variables: any, context: any) => {
      const currentUserId = context?.connectionParams?.userId || context?.req?.user?.userId;
      return payload.userId === currentUserId;
    },
    resolve: (value: any) => value.todoUpdated,
  })
  todoUpdated(@Context() _ctx: any) {
    return this.pubsub.asyncIterator('todoUpdated');
  }

  @Subscription(() => String, {
    filter: (payload: any, _variables: any, context: any) => {
      const currentUserId = context?.connectionParams?.userId || context?.req?.user?.userId;
      return payload.userId === currentUserId;
    },
    resolve: (value: any) => value.todoDeleted,
  })
  todoDeleted(@Context() _ctx: any) {
    return this.pubsub.asyncIterator('todoDeleted');
  }
}
