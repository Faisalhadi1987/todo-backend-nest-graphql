 import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TodosModule } from './todos/todos.module';
import { PubsubModule } from './pubsub/pubsub.module';
import { UsersService } from './users/users.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
      sortSchema: true,
      // Remove Apollo plugin type headache; just use playground in dev
      playground: true,
      subscriptions: { 'graphql-ws': true },
      context: ({ req, res, extra }: { req: any; res: any; extra: any }) => {
        const headers = req?.headers ?? extra?.request?.headers ?? {};
        return { req, res, headers };
      }
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({ uri: cfg.get<string>('MONGO_URI') })
    }),
    PubsubModule,
    AuthModule,
    UsersModule,
    TodosModule
  ]
})
export class AppModule implements OnModuleInit {
  constructor(private readonly usersService: UsersService) {}
  async onModuleInit() {
    await this.usersService.bootstrapAdminIfEmpty();
  }
}
