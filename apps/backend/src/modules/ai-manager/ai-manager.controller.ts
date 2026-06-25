import { Controller, Post, Body, Get } from '@nestjs/common';
import { SystemBrainService } from './brain/system-brain.service';

@Controller('ai')
export class AiManagerController {

  constructor(
    private readonly brainService: SystemBrainService,
  ) {}

  @Post('chat')
  async chat(@Body() body: { message: string }) {
    return this.brainService.process(body.message);
  }

  @Get('status')
  status() {
    return {
      ok: true,
      app: 'KVRAT.ai',
      engine: 'K.V.R',
    };
  }
}