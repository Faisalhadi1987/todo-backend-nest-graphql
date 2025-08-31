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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const graphql_1 = require("@nestjs/graphql");
const apollo_1 = require("@nestjs/apollo");
const mongoose_1 = require("@nestjs/mongoose");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const todos_module_1 = require("./todos/todos.module");
const pubsub_module_1 = require("./pubsub/pubsub.module");
const users_service_1 = require("./users/users.service");
let AppModule = class AppModule {
    constructor(usersService) {
        this.usersService = usersService;
    }
    async onModuleInit() {
        await this.usersService.bootstrapAdminIfEmpty();
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
            graphql_1.GraphQLModule.forRoot({
                driver: apollo_1.ApolloDriver,
                autoSchemaFile: 'schema.gql',
                sortSchema: true,
                playground: true,
                subscriptions: { 'graphql-ws': true },
                context: ({ req, res, extra }) => {
                    var _a, _b, _c;
                    const headers = (_c = (_a = req === null || req === void 0 ? void 0 : req.headers) !== null && _a !== void 0 ? _a : (_b = extra === null || extra === void 0 ? void 0 : extra.request) === null || _b === void 0 ? void 0 : _b.headers) !== null && _c !== void 0 ? _c : {};
                    return { req, res, headers };
                }
            }),
            mongoose_1.MongooseModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (cfg) => ({ uri: cfg.get('MONGO_URI') })
            }),
            pubsub_module_1.PubsubModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            todos_module_1.TodosModule
        ]
    }),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], AppModule);
//# sourceMappingURL=app.module.js.map