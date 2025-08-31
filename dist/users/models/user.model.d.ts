export declare enum Role {
    USER = "USER",
    ADMIN = "ADMIN"
}
export declare class UserModel {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: Role;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=user.model.d.ts.map