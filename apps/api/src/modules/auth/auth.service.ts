import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  async validateUser(phone: string, password: string) {
    // MVP: placeholder — connect to Prisma User in next iteration
    throw new UnauthorizedException('Auth not wired to DB yet');
  }

  async login(phone: string, password: string) {
    const payload = { sub: 'temp', phone };
    return { access_token: this.jwt.sign(payload) };
  }
}

// Re-export for barrel
export { AuthService };