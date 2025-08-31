import { Args, Int, Mutation, Query, Resolver, Field, ObjectType } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { UserModel, Role } from './models/user.model';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ObjectType()
class UsersConnection {
  @Field(() => [UserModel]) nodes!: UserModel[];
  @Field(() => Int) totalCount!: number;
  @Field() hasNextPage!: boolean;
}

@Resolver(() => UserModel)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(GqlAuthGuard)
  @Query(() => UserModel)
  me(@CurrentUser() user: any) {
    return this.usersService.findById(user.userId);
  }

  @UseGuards(GqlAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Query(() => UsersConnection)
  users(
    @Args('limit', { type: () => Int, nullable: true }) limit = 20,
    @Args('offset', { type: () => Int, nullable: true }) offset = 0
  ) {
    return this.usersService.listUsers(limit, offset);
  }

  @UseGuards(GqlAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Mutation(() => UserModel)
  updateUserRole(
    @Args('userId') userId: string,
    @Args('role', { type: () => Role }) role: Role
  ) {
    return this.usersService.updateRole(userId, role);
  }

  @UseGuards(GqlAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Mutation(() => UserModel)
  deactivateUser(@Args('userId') userId: string) {
    return this.usersService.deactivate(userId);
  }
}
