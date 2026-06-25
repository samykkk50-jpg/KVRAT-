import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class ImageGeneratorService {
  private client: OpenAI;

  constructor() {
    const key = process.env.OPENAI_API_KEY;

    if (!key) {
      throw new Error('OPENAI_API_KEY is missing');
    }

    this.client = new OpenAI({
      apiKey: key,
    });
  }

  async generate(prompt: string) {
    try {
      const result = await this.client.images.generate({
        model: 'gpt-image-1',
        prompt: this.buildBrandPrompt(prompt),
        size: '1024x1024',
      });

      return {
        success: true,
        prompt,
        image: result.data?.[0],
      };
    } catch (error: any) {
      return {
        success: false,
        error: error?.message || 'Image generation failed',
        details: error,
      };
    }
  }

  private buildBrandPrompt(prompt: string) {
    return `
KVRAT Brand Identity Style:
- futuristic AI system design
- orange and blue color palette
- clean modern UI aesthetic
- tech startup landing page visuals
- premium, minimal, high-end design

User request:
${prompt}
`;
  }
}