import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { ConfigService } from '@nestjs/config';
import { LoginInput } from './dto/login.input';
import { RegisterInput } from './dto/register.input';
import { AdminLoginInput } from './dto/admin-login.input';
import { User } from '../users/schemas/user.schema';
export declare class AuthService {
    private readonly users;
    private readonly jwt;
    private readonly config;
    private readonly saltRounds;
    constructor(users: UsersService, jwt: JwtService, config: ConfigService);
    private parseExpiresToSeconds;
    private getEnv;
    private signAccess;
    private signRefresh;
    register(input: RegisterInput): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    login(input: LoginInput): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    adminLogin(input: AdminLoginInput, adminCode?: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    refreshToken(token: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, User, {}, {}> & User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
        expiresIn: number;
    }>;
    logout(userId: string, refreshToken?: string): Promise<boolean>;
    changePassword(userId: string, oldPassword: string, newPassword: string): Promise<boolean>;
    resetPassword(token: string, newPassword: string): Promise<boolean>;
    createResetTokenForUserId(userId: string): string;
}
//# sourceMappingURL=auth.service.d.ts.map