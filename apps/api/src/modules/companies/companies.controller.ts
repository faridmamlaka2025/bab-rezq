import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { CompaniesService } from './companies.service';

@Controller('companies')
export class CompaniesController {
  constructor(private companies: CompaniesService) {}

  @Get()
  async list() {
    return this.companies.findAll();
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.companies.findOne(id);
  }

  @Post()
  async create(@Body() data: any) {
    return { id: 'temp', ...data, created: true };
  }
}

// Re-export
export { CompaniesController };