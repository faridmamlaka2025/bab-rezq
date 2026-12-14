import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
  async findOne(id: string) {
    throw new NotFoundException('User service not wired to DB yet');
  }

  async updateProfile(id: string, data: any) {
    return { id, ...data, updated: true };
  }
}

// Re-export
export { UsersService };