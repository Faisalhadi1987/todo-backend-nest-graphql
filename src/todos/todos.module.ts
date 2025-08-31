 import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TodosResolver } from './todos.resolver';
import { TodosService } from './todos.service';
import { Todo, TodoSchema } from './schemas/todo.schema';
import { PubsubModule } from '../pubsub/pubsub.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Todo.name, schema: TodoSchema }]),
    PubsubModule, // <-- make sure this is here
  ],
  providers: [TodosResolver, TodosService],
  exports: [TodosService],
})
export class TodosModule {}
