import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { ApplicationsService } from './applications.service';

@Controller('applications')
export class ApplicationsController {
  constructor(private applications: ApplicationsService) {}

  @Get()
  async list() {
    return this.applications.findAll();
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.applications.findOne(id);
  }

  @Post()
  async create(@Body() data: any) {
    return { id: 'temp', ...data, created: true };
  }
}

// Re-export
export { ApplicationsController };