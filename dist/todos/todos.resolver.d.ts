import { TodosService } from './todos.service';
import { CreateTodoInput } from './dto/create-todo.input';
import { UpdateTodoInput } from './dto/update-todo.input';
import { TodoFilter } from './dto/todo-filter.input';
import { TodoSort } from './dto/todo-sort.input';
import { PubSub } from 'graphql-subscriptions';
export declare class TodosResolver {
    private readonly todosService;
    private readonly pubsub;
    constructor(todosService: TodosService, pubsub: PubSub);
    todos(user: any, filter?: TodoFilter, sort?: TodoSort, limit?: number, offset?: number): Promise<{
        nodes: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
            _id: string;
        }> & {
            __v: number;
        })[];
        totalCount: number;
        hasNextPage: boolean;
    }>;
    todo(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    createTodo(user: any, input: CreateTodoInput): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    updateTodo(user: any, id: string, input: UpdateTodoInput): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    deleteTodo(user: any, id: string): Promise<boolean>;
    toggleTodoComplete(user: any, id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/todo.schema").Todo, {}, {}> & import("./schemas/todo.schema").Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    todoStats(user: any): Promise<{
        total: number;
        completed: number;
        pending: number;
        low: number;
        medium: number;
        high: number;
    }>;
    todoAdded(_ctx: any): AsyncIterator<unknown, any, any>;
    todoUpdated(_ctx: any): AsyncIterator<unknown, any, any>;
    todoDeleted(_ctx: any): AsyncIterator<unknown, any, any>;
}
//# sourceMappingURL=todos.resolver.d.ts.map