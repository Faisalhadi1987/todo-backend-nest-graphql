 import { Global, Module } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';

export const PUBSUB = 'PUBSUB';

@Global() // <-- makes PUBSUB available app-wide (still fine to import explicitly)
@Module({
  providers: [{ provide: PUBSUB, useValue: new PubSub() }],
  exports: [PUBSUB],
})
export class PubsubModule {}
