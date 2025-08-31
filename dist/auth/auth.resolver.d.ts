import { AuthService } from './auth.service';
import { RegisterInput } from './dto/register.input';
import { LoginInput } from './dto/login.input';
import { AdminLoginInput } from './dto/admin-login.input';
export declare class AuthResolver {
    private readonly auth;
    constructor(auth: AuthService);
    register(input: RegisterInput): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    userLogin(input: LoginInput): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    adminLogin(input: AdminLoginInput, ctx: any): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    refreshToken(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("../users/schemas/user.schema").User, {}, {}> & import("../users/schemas/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    logout(user: any, refreshToken?: string): Promise<boolean>;
    changePassword(user: any, oldPassword: string, newPassword: string): Promise<boolean>;
    resetPassword(token: string, newPassword: string): Promise<boolean>;
}
//# sourceMappingURL=auth.resolver.d.ts.map