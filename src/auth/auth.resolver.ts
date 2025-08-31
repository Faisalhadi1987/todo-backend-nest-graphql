 import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { AuthResponse } from './models/auth-response.model';
import { RegisterInput } from './dto/register.input';
import { LoginInput } from './dto/login.input';
import { AdminLoginInput } from './dto/admin-login.input';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver()
export class AuthResolver {
  constructor(private readonly auth: AuthService) {}

  @Mutation(() => AuthResponse)
  register(@Args('input') input: RegisterInput) {
    return this.auth.register(input);
  }

  @Mutation(() => AuthResponse)
  userLogin(@Args('input') input: LoginInput) {
    return this.auth.login(input);
  }

  @Mutation(() => AuthResponse)
  adminLogin(@Args('input') input: AdminLoginInput, @Context() ctx: any) {
    const adminCode = ctx?.headers?.['x-admin-code'];
    return this.auth.adminLogin(input, adminCode);
  }

  @Mutation(() => AuthResponse)
  refreshToken(@Args('refreshToken') refreshToken: string) {
    return this.auth.refreshToken(refreshToken);
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Boolean)
  logout(@CurrentUser() user: any, @Args('refreshToken', { nullable: true }) refreshToken?: string) {
    return this.auth.logout(user.userId, refreshToken);
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Boolean)
  changePassword(@CurrentUser() user: any, @Args('oldPassword') oldPassword: string, @Args('newPassword') newPassword: string) {
    return this.auth.changePassword(user.userId, oldPassword, newPassword);
  }

  @Mutation(() => Boolean)
  resetPassword(@Args('token') token: string, @Args('newPassword') newPassword: string) {
    return this.auth.resetPassword(token, newPassword);
  }
}
