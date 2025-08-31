import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsString, Length, Matches } from 'class-validator';

@InputType()
export class RegisterInput {
  @Field()
  @IsEmail()
  email!: string;

  @Field()
  @IsString()
  @Length(8, 72)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, {
    message: 'Password must include upper, lower, and number'
  })
  password!: string;

  @Field()
  @IsString()
  @Length(2, 50)
  firstName!: string;

  @Field()
  @IsString()
  @Length(2, 50)
  lastName!: string;
}
