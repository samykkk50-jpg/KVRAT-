import { Module } from '@nestjs/common';

import { AiManagerController } from './ai-manager.controller';
import { AiManagerService } from './ai-manager.service';

import { BrainModule } from './brain/brain.module';

@Module({
  imports: [
    BrainModule,
  ],

  controllers: [
    AiManagerController,
  ],

  providers: [
    AiManagerService,
  ],

  exports: [
    AiManagerService,
  ],
})
export class AiManagerModule {}