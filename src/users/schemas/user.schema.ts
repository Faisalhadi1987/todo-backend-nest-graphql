import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  _id!: string;

  @Prop({ unique: true, required: true, lowercase: true, trim: true })
  email!: string;

  @Prop()
  password?: string; // hashed

  @Prop({ required: true })
  firstName!: string;

  @Prop({ required: true })
  lastName!: string;

  @Prop({ enum: ['ADMIN', 'USER'], default: 'USER' })
  role!: 'ADMIN' | 'USER';

  @Prop({ default: true })
  isActive!: boolean;

  @Prop({ type: [String], default: [] })
  refreshTokens!: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({ email: 1 }, { unique: true });
