import { Controller, Post, Body } from '@nestjs/common';
import { ImageGeneratorService } from './image-generator.service';

@Controller('image')
export class ImageGeneratorController {
  constructor(private readonly service: ImageGeneratorService) {}

  @Post('generate')
  async generate(@Body('prompt') prompt: string) {
    return this.service.generate(prompt);
  }
}