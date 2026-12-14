import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('login')
  async login(@Body() body: { phone: string; password: string }) {
    try {
      return await this.auth.login(body.phone, body.password);
    } catch {
      throw new UnauthorizedException('Invalid credentials');
    }
  }

  @Post('register')
  async register(@Body() body: any) {
    return { message: 'Registration endpoint placeholder' };
  }
}

// Re-export
export { AuthController };