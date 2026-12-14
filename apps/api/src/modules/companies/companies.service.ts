import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CompaniesService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    throw new NotFoundException('Company not found');
  }
}

// Re-export
export { CompaniesService };