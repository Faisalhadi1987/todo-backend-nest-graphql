import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    private readonly config: ConfigService
  ) {}

  async bootstrapAdminIfEmpty() {
    const count = await this.userModel.countDocuments({});
    if (count === 0) {
      const email = this.config.get<string>('BOOTSTRAP_ADMIN_EMAIL') || 'admin@example.com';
      const pass = this.config.get<string>('BOOTSTRAP_ADMIN_PASSWORD') || 'Admin1234';
      const hashed = await bcrypt.hash(pass, 12);
      await this.userModel.create({
        email,
        password: hashed,
        firstName: 'Admin',
        lastName: 'User',
        role: 'ADMIN',
        isActive: true
      });
      // eslint-disable-next-line no-console
      console.log('👑 Bootstrapped admin:', email);
    }
  }

  async createUser(data: Partial<User>) {
    return this.userModel.create(data);
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec();
  }

  async findById(id: string) {
    return this.userModel.findById(id).exec();
  }

  async addRefreshToken(userId: string, token: string) {
    await this.userModel.updateOne({ _id: userId }, { $push: { refreshTokens: token } });
  }

  async removeRefreshToken(userId: string, token?: string) {
    if (token) {
      await this.userModel.updateOne({ _id: userId }, { $pull: { refreshTokens: token } });
    } else {
      // remove all tokens for user (logout all)
      await this.userModel.updateOne({ _id: userId }, { $set: { refreshTokens: [] } });
    }
  }

  async updatePassword(userId: string, hashed: string) {
    await this.userModel.updateOne({ _id: userId }, { $set: { password: hashed } });
  }

  async listUsers(limit = 20, offset = 0) {
    const [nodes, totalCount] = await Promise.all([
      this.userModel.find().sort({ createdAt: -1 }).skip(offset).limit(limit).exec(),
      this.userModel.countDocuments()
    ]);
    return { nodes, totalCount, hasNextPage: offset + nodes.length < totalCount };
  }

  async updateRole(userId: string, role: 'ADMIN' | 'USER') {
    return this.userModel.findByIdAndUpdate(userId, { role }, { new: true });
  }

  async deactivate(userId: string) {
    return this.userModel.findByIdAndUpdate(userId, { isActive: false }, { new: true });
  }
}
