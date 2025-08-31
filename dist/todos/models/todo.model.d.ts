export declare enum Priority {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH"
}
export declare class TodoModel {
    id: string;
    title: string;
    description?: string;
    isCompleted: boolean;
    priority: Priority;
    dueDate?: Date;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=todo.model.d.ts.map