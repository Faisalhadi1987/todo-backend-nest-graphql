"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const users_service_1 = require("./users/users.service");
const todos_service_1 = require("./todos/todos.service");
async function run() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const users = app.get(users_service_1.UsersService);
    const todos = app.get(todos_service_1.TodosService);
    const admin = await users.findByEmail('admin@example.com');
    if (admin) {
        await todos.create(admin._id.toString(), {
            title: 'Welcome task',
            description: 'This is your first todo',
            priority: 'MEDIUM',
            dueDate: new Date(Date.now() + 86400000)
        });
        console.log('Seeded first todo');
    }
    await app.close();
}
run().catch((e) => { console.error(e); process.exit(1); });
//# sourceMappingURL=seed.js.map