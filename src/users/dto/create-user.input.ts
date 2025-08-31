import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsEnum, IsOptional, IsString, Length, Matches } from 'class-validator';
import { Role } from '../models/user.model';

@InputType()
export class CreateUserInput {
  @Field()
  @IsEmail()
  email!: string;

  @Field()
  @IsString()
  @Length(2, 50)
  firstName!: string;

  @Field()
  @IsString()
  @Length(2, 50)
  lastName!: string;

  @Field(() => Role, { defaultValue: Role.USER })
  @IsEnum(Role)
  role!: Role;

  @Field()
  @IsString()
  @Length(8, 72)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
  password!: string;
}
