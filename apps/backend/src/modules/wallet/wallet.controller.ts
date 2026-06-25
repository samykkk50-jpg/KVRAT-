import { Body, Controller, Post, Request } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';

@Controller('wallet')
export class WalletController {

  @Post('transfer')
  transfer(@Body() body: any, @Request() req: ExpressRequest) {
    return {
      message: 'transfer endpoint works',
      body,
      user: req.user
    };
  }

  @Post('withdraw')
  withdraw(@Body() body: any, @Request() req: ExpressRequest) {
    return {
      message: 'withdraw endpoint works',
      body,
      user: req.user
    };
  }
}