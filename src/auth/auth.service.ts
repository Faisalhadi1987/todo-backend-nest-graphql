 import { Injectable, UnauthorizedException, ConflictException, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { LoginInput } from './dto/login.input';
import { RegisterInput } from './dto/register.input';
import { AdminLoginInput } from './dto/admin-login.input';
import { User } from '../users/schemas/user.schema';

@Injectable()
export class AuthService {
  private readonly saltRounds = 12;
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService
  ) {}

  // ---- helpers --------------------------------------------------------------

  private parseExpiresToSeconds(s: string | undefined): number {
  if (!s) return 900; // default 15m

  const m = /^([0-9]+)([smhd])$/.exec(s);
  if (!m) return 900; // fallback if string is malformed

  const n = parseInt(m[1] || '0', 10); // ✅ ensure it's a string
  const u = m[2];

  switch (u) {
    case 's': return n;
    case 'm': return n * 60;
    case 'h': return n * 3600;
    case 'd': return n * 86400;
    default:  return 900;
  }
}

  private getEnv(key: string, fallback: string) {
    return this.config.get<string>(key) ?? process.env[key] ?? fallback;
  }

  // ---- token signing --------------------------------------------------------

  // Access token: rely on JwtModule's configured secret (don’t pass an undefined secret here)
  private signAccess(user: User): { token: string; expiresIn: number } {
    const expires = this.config.get<string>('JWT_ACCESS_EXPIRES') || '15m';
    const token = this.jwt.sign(
      { sub: String(user._id), email: user.email, role: user.role },
      { expiresIn: expires } // <-- no secret here; JwtModule already has it
    );
    return { token, expiresIn: this.parseExpiresToSeconds(expires) };
  }

  // Refresh token: has its own secret; provide a fallback for dev
  private signRefresh(userId: string, remember?: boolean): string {
    const expires = remember
      ? this.config.get<string>('JWT_REFRESH_EXPIRES_REMEMBER') || '30d'
      : this.config.get<string>('JWT_REFRESH_EXPIRES') || '7d';
    const secret = this.getEnv('JWT_REFRESH_SECRET', 'dev_default_refresh');
    return this.jwt.sign({ sub: userId, type: 'refresh' }, { secret, expiresIn: expires });
  }

  // ---- flows ----------------------------------------------------------------

  async register(input: RegisterInput) {
    const existing = await this.users.findByEmail(input.email);
    if (existing) throw new ConflictException('Email already exists');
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

  async login(input: LoginInput) {
    const user = await this.users.findByEmail(input.email);
    if (!user || !user.password) throw new UnauthorizedException('Invalid credentials');
    if (!user.isActive) throw new UnauthorizedException('Account deactivated');
    const ok = await bcrypt.compare(input.password, user.password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    const access = this.signAccess(user);
    const refresh = this.signRefresh(String(user._id), input.rememberMe);
    await this.users.addRefreshToken(user._id.toString(), refresh);
    return { accessToken: access.token, refreshToken: refresh, user, expiresIn: access.expiresIn };
  }

  async adminLogin(input: AdminLoginInput, adminCode?: string) {
    const expected = this.config.get<string>('ADMIN_LOGIN_CODE');
    if (expected && adminCode !== expected) throw new ForbiddenException('Invalid admin code');
    const user = await this.users.findByEmail(input.email);
    if (!user || user.role !== 'ADMIN') throw new UnauthorizedException('Admin only');
    if (!user.isActive) throw new UnauthorizedException('Account deactivated');
    const ok = await bcrypt.compare(input.password!, user.password!);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    const access = this.signAccess(user);
    const refresh = this.signRefresh(String(user._id), input.rememberMe);
    await this.users.addRefreshToken(user._id.toString(), refresh);
    return { accessToken: access.token, refreshToken: refresh, user, expiresIn: access.expiresIn };
  }

  async refreshToken(token: string) {
    const secret = this.getEnv('JWT_REFRESH_SECRET', 'dev_default_refresh');
    try {
      const payload = this.jwt.verify(token, { secret });
      if (payload.type !== 'refresh') throw new UnauthorizedException('Invalid refresh token');
      const user = await this.users.findById(payload.sub);
      if (!user) throw new UnauthorizedException('Invalid token');
      if (!user.refreshTokens.includes(token)) throw new UnauthorizedException('Revoked token');
      await this.users.removeRefreshToken(user._id.toString(), token);
      const access = this.signAccess(user);
      const newRefresh = this.signRefresh(String(user._id), false);
      await this.users.addRefreshToken(user._id.toString(), newRefresh);
      return { accessToken: access.token, refreshToken: newRefresh, user, expiresIn: access.expiresIn };
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  async logout(userId: string, refreshToken?: string) {
    await this.users.removeRefreshToken(userId, refreshToken);
    return true;
  }

  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    const user = await this.users.findById(userId);
    if (!user || !user.password) throw new UnauthorizedException('Invalid user');
    const ok = await bcrypt.compare(oldPassword, user.password);
    if (!ok) throw new UnauthorizedException('Invalid old password');
    const hashed = await bcrypt.hash(newPassword, this.saltRounds);
    await this.users.updatePassword(user._id.toString(), hashed);
    return true;
  }

  async resetPassword(token: string, newPassword: string) {
    const secret = this.getEnv('JWT_RESET_SECRET', 'dev_default_reset');
    try {
      const payload = this.jwt.verify(token, { secret });
      if ((payload as any).type !== 'reset') throw new UnauthorizedException('Invalid token');
      const user = await this.users.findById((payload as any).sub);
      if (!user) throw new UnauthorizedException('Invalid user');
      const hashed = await bcrypt.hash(newPassword, this.saltRounds);
      await this.users.updatePassword(user._id.toString(), hashed);
      await this.users.removeRefreshToken(user._id.toString());
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  createResetTokenForUserId(userId: string) {
    const expires = this.config.get<string>('JWT_RESET_EXPIRES') || '1h';
    const secret = this.getEnv('JWT_RESET_SECRET', 'dev_default_reset');
    return this.jwt.sign({ sub: userId, type: 'reset' }, { secret, expiresIn: expires });
  }
}
