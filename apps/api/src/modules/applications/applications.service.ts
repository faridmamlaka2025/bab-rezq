import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ApplicationsService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    throw new NotFoundException('Application not found');
  }
}

// Re-export
export { ApplicationsService };