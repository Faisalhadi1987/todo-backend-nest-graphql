import { ObjectType, Field } from '@nestjs/graphql';
import { UserModel } from '../../users/models/user.model';

@ObjectType()
export class AuthResponse {
  @Field()
  accessToken!: string;   // ✅ Use "!"

  @Field()
  refreshToken!: string;

  @Field(() => UserModel)
  user!: UserModel;

  @Field()
  expiresIn!: number;
}
