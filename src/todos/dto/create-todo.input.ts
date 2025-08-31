import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { Priority } from '../models/todo.model';

@InputType()
export class CreateTodoInput {
  @Field()
  @IsString()
  @Length(1, 200)
  title!: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @Length(0, 2000)
  description?: string;

  @Field(() => Priority)
  @IsEnum(Priority)
  priority!: Priority;

  @Field({ nullable: true })
  @IsOptional()
  dueDate?: Date;
}
