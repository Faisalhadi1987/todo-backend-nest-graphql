
import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class TodoStats {
  @Field(() => Int)
  total!: number;      // "!" avoids strictPropertyInitialization error

  @Field(() => Int)
  completed!: number;

  @Field(() => Int)
  pending!: number;
}
