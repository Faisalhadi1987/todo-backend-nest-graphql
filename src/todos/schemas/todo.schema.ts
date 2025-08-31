 import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes } from 'mongoose';

export type TodoDocument = HydratedDocument<Todo>;

@Schema({ timestamps: true })
export class Todo {
  _id!: string;

  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ default: false })
  isCompleted!: boolean;

  @Prop({ enum: ['LOW','MEDIUM','HIGH'], default: 'LOW' })
  priority!: 'LOW'|'MEDIUM'|'HIGH';

  @Prop()
  dueDate?: Date;

  @Prop({ type: SchemaTypes.ObjectId, ref: 'User', index: true })
  userId!: string;

  // 👇 Type-only: let TS know timestamps exist (do NOT use @Prop here)
  createdAt!: Date;
  updatedAt!: Date;
}

export const TodoSchema = SchemaFactory.createForClass(Todo);
TodoSchema.index({ createdAt: -1 });
TodoSchema.index({ priority: 1, dueDate: 1 });
TodoSchema.index({ title: 'text', description: 'text' });
