import { Controller, Get, Post, Body } from '@nestjs/common';
import type { Appointment } from './appointments.service'; // 👈 nota el "import type"
import { AppointmentsService } from './appointments.service';

@Controller('appointments')
export class AppointmentsController {
  constructor(private service: AppointmentsService) {}

  @Post()
  create(@Body() data: Appointment) {
    return this.service.create(data);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
