import { Model } from 'mongoose';
import { Todo, TodoDocument } from './schemas/todo.schema';
import { CreateTodoInput } from './dto/create-todo.input';
import { UpdateTodoInput } from './dto/update-todo.input';
import { TodoFilter } from './dto/todo-filter.input';
import { TodoSort } from './dto/todo-sort.input';
export declare class TodosService {
    private readonly todoModel;
    constructor(todoModel: Model<TodoDocument>);
    create(userId: string, input: CreateTodoInput): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    findById(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    update(user: any, id: string, input: UpdateTodoInput): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    delete(user: any, id: string): Promise<boolean>;
    toggleComplete(user: any, id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    query(user: any, filter: TodoFilter | undefined, sort: TodoSort | undefined, limit?: number, offset?: number): Promise<{
        nodes: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
            _id: string;
        }> & {
            __v: number;
        })[];
        totalCount: number;
        hasNextPage: boolean;
        edges: {
            node: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
                _id: string;
            }> & {
                __v: number;
            }, {}, {}> & import("mongoose").Document<unknown, {}, Todo, {}, {}> & Todo & Required<{
                _id: string;
            }> & {
                __v: number;
            };
            cursor: string;
        }[];
    }>;
    stats(user: any): Promise<{
        total: number;
        completed: number;
        pending: number;
        low: number;
        medium: number;
        high: number;
    }>;
}
//# sourceMappingURL=todos.service.d.ts.map