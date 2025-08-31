import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { TodosService } from './todos/todos.service';

async function run() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const users = app.get(UsersService);
  const todos = app.get(TodosService);

  const admin = await users.findByEmail('admin@example.com');
  if (admin) {
    await todos.create(admin._id.toString(), {
      title: 'Welcome task',
      description: 'This is your first todo',
      priority: 'MEDIUM',
      dueDate: new Date(Date.now() + 86400000)
    } as any);
    // eslint-disable-next-line no-console
    console.log('Seeded first todo');
  }
  await app.close();
}
run().catch((e) => { console.error(e); process.exit(1); });
