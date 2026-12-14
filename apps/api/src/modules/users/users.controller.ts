import { Controller, Get, Param, Body, Patch, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Get(':id')
  async getProfile(@Param('id') id: string) {
    return this.users.findOne(id);
  }

  @Patch(':id')
  async updateProfile(@Param('id') id: string, @Body() data: any) {
    return this.users.updateProfile(id, data);
  }
}

// Re-export
export { UsersController };