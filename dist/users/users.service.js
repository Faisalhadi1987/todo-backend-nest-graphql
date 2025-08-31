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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./schemas/user.schema");
const bcrypt = require("bcrypt");
const config_1 = require("@nestjs/config");
let UsersService = class UsersService {
    constructor(userModel, config) {
        this.userModel = userModel;
        this.config = config;
    }
    async bootstrapAdminIfEmpty() {
        const count = await this.userModel.countDocuments({});
        if (count === 0) {
            const email = this.config.get('BOOTSTRAP_ADMIN_EMAIL') || 'admin@example.com';
            const pass = this.config.get('BOOTSTRAP_ADMIN_PASSWORD') || 'Admin1234';
            const hashed = await bcrypt.hash(pass, 12);
            await this.userModel.create({
                email,
                password: hashed,
                firstName: 'Admin',
                lastName: 'User',
                role: 'ADMIN',
                isActive: true
            });
            console.log('👑 Bootstrapped admin:', email);
        }
    }
    async createUser(data) {
        return this.userModel.create(data);
    }
    async findByEmail(email) {
        return this.userModel.findOne({ email }).exec();
    }
    async findById(id) {
        return this.userModel.findById(id).exec();
    }
    async addRefreshToken(userId, token) {
        await this.userModel.updateOne({ _id: userId }, { $push: { refreshTokens: token } });
    }
    async removeRefreshToken(userId, token) {
        if (token) {
            await this.userModel.updateOne({ _id: userId }, { $pull: { refreshTokens: token } });
        }
        else {
            await this.userModel.updateOne({ _id: userId }, { $set: { refreshTokens: [] } });
        }
    }
    async updatePassword(userId, hashed) {
        await this.userModel.updateOne({ _id: userId }, { $set: { password: hashed } });
    }
    async listUsers(limit = 20, offset = 0) {
        const [nodes, totalCount] = await Promise.all([
            this.userModel.find().sort({ createdAt: -1 }).skip(offset).limit(limit).exec(),
            this.userModel.countDocuments()
        ]);
        return { nodes, totalCount, hasNextPage: offset + nodes.length < totalCount };
    }
    async updateRole(userId, role) {
        return this.userModel.findByIdAndUpdate(userId, { role }, { new: true });
    }
    async deactivate(userId) {
        return this.userModel.findByIdAndUpdate(userId, { isActive: false }, { new: true });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        config_1.ConfigService])
], UsersService);
//# sourceMappingURL=users.service.js.map