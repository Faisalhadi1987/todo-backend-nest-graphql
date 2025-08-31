import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}
registerEnumType(Priority, { name: 'Priority' });

@ObjectType('Todo')
export class TodoModel {
  @Field(() => ID)
  id!: string;

  @Field()
  title!: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  isCompleted!: boolean;

  @Field(() => Priority)
  priority!: Priority;

  @Field({ nullable: true })
  dueDate?: Date;

  @Field()
  userId!: string;

  @Field()
  createdAt!: Date;

  @Field()
  updatedAt!: Date;
}
