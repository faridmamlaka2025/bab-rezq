import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}

// Placeholder implementations to keep structure compilable
export { AuthService } from './auth.service';
export { AuthController } from './auth.controller';
export { JwtStrategy } from './strategies/jwt.strategy';