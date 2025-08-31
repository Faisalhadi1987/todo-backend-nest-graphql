import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { ConfigService } from '@nestjs/config';
export declare class UsersService {
    private readonly userModel;
    private readonly config;
    constructor(userModel: Model<UserDocument>, config: ConfigService);
    bootstrapAdminIfEmpty(): Promise<void>;
    createUser(data: Partial<User>): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    findByEmail(email: string): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    addRefreshToken(userId: string, token: string): Promise<void>;
    removeRefreshToken(userId: string, token?: string): Promise<void>;
    updatePassword(userId: string, hashed: string): Promise<void>;
    listUsers(limit?: number, offset?: number): Promise<{
        nodes: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        })[];
        totalCount: number;
        hasNextPage: boolean;
    }>;
    updateRole(userId: string, role: 'ADMIN' | 'USER'): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    deactivate(userId: string): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
}
//# sourceMappingURL=users.service.d.ts.map