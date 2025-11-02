import { Controller, Get, Post, Body, Param, NotFoundException } from '@nestjs/common';
import { TreatmentsService } from './treatments.service';

@Controller('treatments')
export class TreatmentsController {
  constructor(private readonly treatmentsService: TreatmentsService) {}

  @Post()
  create(@Body() body: { petId: number; description: string; date: string }) {
    return this.treatmentsService.create(body);
  }

  @Get()
  findAll() {
    return this.treatmentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const treatment = this.treatmentsService.findOne(Number(id));
    if (!treatment) {
      throw new NotFoundException(`Treatment with id ${id} not found.`);
    }
    return treatment;
  }

  @Get('history/:petId')
  historyByPet(@Param('petId') petId: string) {
    return this.treatmentsService.historyByPet(Number(petId));
  }
}
