import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class JobsService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    throw new NotFoundException('Job not found');
  }
}

// Re-export
export { JobsService };