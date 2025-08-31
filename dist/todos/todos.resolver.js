"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodosResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const gql_auth_guard_1 = require("../common/guards/gql-auth.guard");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const todos_service_1 = require("./todos.service");
const todo_model_1 = require("./models/todo.model");
const create_todo_input_1 = require("./dto/create-todo.input");
const update_todo_input_1 = require("./dto/update-todo.input");
const todo_filter_input_1 = require("./dto/todo-filter.input");
const todo_sort_input_1 = require("./dto/todo-sort.input");
const pubsub_module_1 = require("../pubsub/pubsub.module");
const graphql_subscriptions_1 = require("graphql-subscriptions");
const graphql_2 = require("@nestjs/graphql");
const todo_stats_model_1 = require("./models/todo-stats.model");
let TodoConnection = class TodoConnection {
};
__decorate([
    (0, graphql_2.Field)(() => [todo_model_1.TodoModel]),
    __metadata("design:type", Array)
], TodoConnection.prototype, "nodes", void 0);
__decorate([
    (0, graphql_2.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], TodoConnection.prototype, "totalCount", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", Boolean)
], TodoConnection.prototype, "hasNextPage", void 0);
TodoConnection = __decorate([
    (0, graphql_2.ObjectType)()
], TodoConnection);
let TodosResolver = class TodosResolver {
    constructor(todosService, pubsub) {
        this.todosService = todosService;
        this.pubsub = pubsub;
    }
    async todos(user, filter, sort, limit = 20, offset = 0) {
        const res = await this.todosService.query(user, filter, sort, limit, offset);
        return { nodes: res.nodes, totalCount: res.totalCount, hasNextPage: res.hasNextPage };
    }
    todo(id) {
        return this.todosService.findById(id);
    }
    async createTodo(user, input) {
        const todo = await this.todosService.create(user.userId, input);
        await this.pubsub.publish('todoAdded', { todoAdded: todo, userId: user.userId });
        return todo;
    }
    async updateTodo(user, id, input) {
        const todo = await this.todosService.update(user, id, input);
        await this.pubsub.publish('todoUpdated', { todoUpdated: todo, userId: String(todo.userId) });
        return todo;
    }
    async deleteTodo(user, id) {
        const before = await this.todosService.findById(id);
        const ok = await this.todosService.delete(user, id);
        if (ok) {
            await this.pubsub.publish('todoDeleted', { todoDeleted: id, userId: String(before.userId) });
        }
        return ok;
    }
    async toggleTodoComplete(user, id) {
        const todo = await this.todosService.toggleComplete(user, id);
        await this.pubsub.publish('todoUpdated', { todoUpdated: todo, userId: String(todo.userId) });
        return todo;
    }
    todoStats(user) {
        return this.todosService.stats(user);
    }
    todoAdded(_ctx) {
        return this.pubsub.asyncIterator('todoAdded');
    }
    todoUpdated(_ctx) {
        return this.pubsub.asyncIterator('todoUpdated');
    }
    todoDeleted(_ctx) {
        return this.pubsub.asyncIterator('todoDeleted');
    }
};
exports.TodosResolver = TodosResolver;
__decorate([
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Query)(() => TodoConnection),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('filter', { nullable: true })),
    __param(2, (0, graphql_1.Args)('sort', { nullable: true })),
    __param(3, (0, graphql_1.Args)('limit', { type: () => graphql_1.Int, nullable: true })),
    __param(4, (0, graphql_1.Args)('offset', { type: () => graphql_1.Int, nullable: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, todo_filter_input_1.TodoFilter,
        todo_sort_input_1.TodoSort, Object, Object]),
    __metadata("design:returntype", Promise)
], TodosResolver.prototype, "todos", null);
__decorate([
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Query)(() => todo_model_1.TodoModel),
    __param(0, (0, graphql_1.Args)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TodosResolver.prototype, "todo", null);
__decorate([
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Mutation)(() => todo_model_1.TodoModel),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_todo_input_1.CreateTodoInput]),
    __metadata("design:returntype", Promise)
], TodosResolver.prototype, "createTodo", null);
__decorate([
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Mutation)(() => todo_model_1.TodoModel),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('id')),
    __param(2, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, update_todo_input_1.UpdateTodoInput]),
    __metadata("design:returntype", Promise)
], TodosResolver.prototype, "updateTodo", null);
__decorate([
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Mutation)(() => Boolean),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], TodosResolver.prototype, "deleteTodo", null);
__decorate([
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Mutation)(() => todo_model_1.TodoModel),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], TodosResolver.prototype, "toggleTodoComplete", null);
__decorate([
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Query)(() => todo_stats_model_1.TodoStats),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TodosResolver.prototype, "todoStats", null);
__decorate([
    (0, graphql_1.Subscription)(() => todo_model_1.TodoModel, {
        filter: (payload, _variables, context) => {
            var _a, _b, _c;
            const currentUserId = ((_a = context === null || context === void 0 ? void 0 : context.connectionParams) === null || _a === void 0 ? void 0 : _a.userId) || ((_c = (_b = context === null || context === void 0 ? void 0 : context.req) === null || _b === void 0 ? void 0 : _b.user) === null || _c === void 0 ? void 0 : _c.userId);
            return payload.userId === currentUserId;
        },
        resolve: (value) => value.todoAdded,
    }),
    __param(0, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TodosResolver.prototype, "todoAdded", null);
__decorate([
    (0, graphql_1.Subscription)(() => todo_model_1.TodoModel, {
        filter: (payload, _variables, context) => {
            var _a, _b, _c;
            const currentUserId = ((_a = context === null || context === void 0 ? void 0 : context.connectionParams) === null || _a === void 0 ? void 0 : _a.userId) || ((_c = (_b = context === null || context === void 0 ? void 0 : context.req) === null || _b === void 0 ? void 0 : _b.user) === null || _c === void 0 ? void 0 : _c.userId);
            return payload.userId === currentUserId;
        },
        resolve: (value) => value.todoUpdated,
    }),
    __param(0, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TodosResolver.prototype, "todoUpdated", null);
__decorate([
    (0, graphql_1.Subscription)(() => String, {
        filter: (payload, _variables, context) => {
            var _a, _b, _c;
            const currentUserId = ((_a = context === null || context === void 0 ? void 0 : context.connectionParams) === null || _a === void 0 ? void 0 : _a.userId) || ((_c = (_b = context === null || context === void 0 ? void 0 : context.req) === null || _b === void 0 ? void 0 : _b.user) === null || _c === void 0 ? void 0 : _c.userId);
            return payload.userId === currentUserId;
        },
        resolve: (value) => value.todoDeleted,
    }),
    __param(0, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TodosResolver.prototype, "todoDeleted", null);
exports.TodosResolver = TodosResolver = __decorate([
    (0, graphql_1.Resolver)(() => todo_model_1.TodoModel),
    __param(1, (0, common_1.Inject)(pubsub_module_1.PUBSUB)),
    __metadata("design:paramtypes", [todos_service_1.TodosService,
        graphql_subscriptions_1.PubSub])
], TodosResolver);
//# sourceMappingURL=todos.resolver.js.map