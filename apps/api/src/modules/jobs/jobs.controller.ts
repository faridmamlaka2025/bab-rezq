import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {
  constructor(private jobs: JobsService) {}

  @Get()
  async list() {
    return this.jobs.findAll();
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.jobs.findOne(id);
  }

  @Post()
  async create(@Body() data: any) {
    return { id: 'temp', ...data, created: true };
  }
}

// Re-export
export { JobsController };