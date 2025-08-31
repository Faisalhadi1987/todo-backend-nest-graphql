import { HydratedDocument } from 'mongoose';
export type TodoDocument = HydratedDocument<Todo>;
export declare class Todo {
    _id: string;
    title: string;
    description?: string;
    isCompleted: boolean;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate?: Date;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const TodoSchema: import("mongoose").Schema<Todo, import("mongoose").Model<Todo, any, any, any, import("mongoose").Document<unknown, any, Todo, any, {}> & Todo & Required<{
    _id: string;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Todo, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Todo>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Todo> & Required<{
    _id: string;
}> & {
    __v: number;
}>;
//# sourceMappingURL=todo.schema.d.ts.map