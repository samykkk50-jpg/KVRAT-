import { Body, Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {

  @Post('register')
  register() {
    return { message: 'register works' };
  }

  @Post('login')
  login() {
    return { message: 'login works' };
  }
}