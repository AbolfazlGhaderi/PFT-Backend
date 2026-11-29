import { Module } from '@nestjs/common';

import { SubscriptionController } from './subscription.controller.js';
import { SubscriptionService } from './subscription.service.js';

// repositories come from the global DatabaseModule, no forFeature needed
@Module({
  controllers: [SubscriptionController],
  providers: [SubscriptionService],
  exports: [SubscriptionService],
})
export class SubscriptionModule {}
