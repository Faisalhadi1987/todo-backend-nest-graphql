import { UsersService } from './users.service';
import { Role } from './models/user.model';
export declare class UsersResolver {
    private readonly usersService;
    constructor(usersService: UsersService);
    me(user: any): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    users(limit?: number, offset?: number): Promise<{
        nodes: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        })[];
        totalCount: number;
        hasNextPage: boolean;
    }>;
    updateUserRole(userId: string, role: Role): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    deactivateUser(userId: string): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, {}> & import("./schemas/user.schema").User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
}
//# sourceMappingURL=users.resolver.d.ts.map