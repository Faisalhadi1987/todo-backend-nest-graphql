"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const users_service_1 = require("../users/users.service");
const bcrypt = require("bcrypt");
const config_1 = require("@nestjs/config");
let AuthService = class AuthService {
    constructor(users, jwt, config) {
        this.users = users;
        this.jwt = jwt;
        this.config = config;
        this.saltRounds = 12;
    }
    parseExpiresToSeconds(s) {
        if (!s)
            return 900;
        const m = /^([0-9]+)([smhd])$/.exec(s);
        if (!m)
            return 900;
        const n = parseInt(m[1] || '0', 10);
        const u = m[2];
        switch (u) {
            case 's': return n;
            case 'm': return n * 60;
            case 'h': return n * 3600;
            case 'd': return n * 86400;
            default: return 900;
        }
    }
    getEnv(key, fallback) {
        var _a, _b;
        return (_b = (_a = this.config.get(key)) !== null && _a !== void 0 ? _a : process.env[key]) !== null && _b !== void 0 ? _b : fallback;
    }
    signAccess(user) {
        const expires = this.config.get('JWT_ACCESS_EXPIRES') || '15m';
        const token = this.jwt.sign({ sub: String(user._id), email: user.email, role: user.role }, { expiresIn: expires });
        return { token, expiresIn: this.parseExpiresToSeconds(expires) };
    }
    signRefresh(userId, remember) {
        const expires = remember
            ? this.config.get('JWT_REFRESH_EXPIRES_REMEMBER') || '30d'
            : this.config.get('JWT_REFRESH_EXPIRES') || '7d';
        const secret = this.getEnv('JWT_REFRESH_SECRET', 'dev_default_refresh');
        return this.jwt.sign({ sub: userId, type: 'refresh' }, { secret, expiresIn: expires });
    }
    async register(input) {
        const existing = await this.users.findByEmail(input.email);
        if (existing)
            throw new common_1.ConflictException('Email already exists');
        const hashed = await bcrypt.hash(input.password, this.saltRounds);
        const user = await this.users.createUser({
            email: input.email,
            password: hashed,
            firstName: input.firstName,
            lastName: input.lastName,
            role: 'USER',
            isActive: true
        });
        const access = this.signAccess(user);
        const refresh = this.signRefresh(String(user._id), false);
        await this.users.addRefreshToken(user._id.toString(), refresh);
        return { accessToken: access.token, refreshToken: refresh, user, expiresIn: access.expiresIn };
    }
    async login(input) {
        const user = await this.users.findByEmail(input.email);
        if (!user || !user.password)
            throw new common_1.UnauthorizedException('Invalid credentials');
        if (!user.isActive)
            throw new common_1.UnauthorizedException('Account deactivated');
        const ok = await bcrypt.compare(input.password, user.password);
        if (!ok)
            throw new common_1.UnauthorizedException('Invalid credentials');
        const access = this.signAccess(user);
        const refresh = this.signRefresh(String(user._id), input.rememberMe);
        await this.users.addRefreshToken(user._id.toString(), refresh);
        return { accessToken: access.token, refreshToken: refresh, user, expiresIn: access.expiresIn };
    }
    async adminLogin(input, adminCode) {
        const expected = this.config.get('ADMIN_LOGIN_CODE');
        if (expected && adminCode !== expected)
            throw new common_1.ForbiddenException('Invalid admin code');
        const user = await this.users.findByEmail(input.email);
        if (!user || user.role !== 'ADMIN')
            throw new common_1.UnauthorizedException('Admin only');
        if (!user.isActive)
            throw new common_1.UnauthorizedException('Account deactivated');
        const ok = await bcrypt.compare(input.password, user.password);
        if (!ok)
            throw new common_1.UnauthorizedException('Invalid credentials');
        const access = this.signAccess(user);
        const refresh = this.signRefresh(String(user._id), input.rememberMe);
        await this.users.addRefreshToken(user._id.toString(), refresh);
        return { accessToken: access.token, refreshToken: refresh, user, expiresIn: access.expiresIn };
    }
    async refreshToken(token) {
        const secret = this.getEnv('JWT_REFRESH_SECRET', 'dev_default_refresh');
        try {
            const payload = this.jwt.verify(token, { secret });
            if (payload.type !== 'refresh')
                throw new common_1.UnauthorizedException('Invalid refresh token');
            const user = await this.users.findById(payload.sub);
            if (!user)
                throw new common_1.UnauthorizedException('Invalid token');
            if (!user.refreshTokens.includes(token))
                throw new common_1.UnauthorizedException('Revoked token');
            await this.users.removeRefreshToken(user._id.toString(), token);
            const access = this.signAccess(user);
            const newRefresh = this.signRefresh(String(user._id), false);
            await this.users.addRefreshToken(user._id.toString(), newRefresh);
            return { accessToken: access.token, refreshToken: newRefresh, user, expiresIn: access.expiresIn };
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid or expired token');
        }
    }
    async logout(userId, refreshToken) {
        await this.users.removeRefreshToken(userId, refreshToken);
        return true;
    }
    async changePassword(userId, oldPassword, newPassword) {
        const user = await this.users.findById(userId);
        if (!user || !user.password)
            throw new common_1.UnauthorizedException('Invalid user');
        const ok = await bcrypt.compare(oldPassword, user.password);
        if (!ok)
            throw new common_1.UnauthorizedException('Invalid old password');
        const hashed = await bcrypt.hash(newPassword, this.saltRounds);
        await this.users.updatePassword(user._id.toString(), hashed);
        return true;
    }
    async resetPassword(token, newPassword) {
        const secret = this.getEnv('JWT_RESET_SECRET', 'dev_default_reset');
        try {
            const payload = this.jwt.verify(token, { secret });
            if (payload.type !== 'reset')
                throw new common_1.UnauthorizedException('Invalid token');
            const user = await this.users.findById(payload.sub);
            if (!user)
                throw new common_1.UnauthorizedException('Invalid user');
            const hashed = await bcrypt.hash(newPassword, this.saltRounds);
            await this.users.updatePassword(user._id.toString(), hashed);
            await this.users.removeRefreshToken(user._id.toString());
            return true;
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid or expired token');
        }
    }
    createResetTokenForUserId(userId) {
        const expires = this.config.get('JWT_RESET_EXPIRES') || '1h';
        const secret = this.getEnv('JWT_RESET_SECRET', 'dev_default_reset');
        return this.jwt.sign({ sub: userId, type: 'reset' }, { secret, expiresIn: expires });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map