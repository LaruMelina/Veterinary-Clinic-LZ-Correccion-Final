import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { PetsService } from './pets.service';

@Controller('pets')
export class PetsController {
  constructor(private service: PetsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: number) {
    return this.service.findById(Number(id));
  }

  @Get('pending/checkup')
  pending() {
    return this.service.findPendingCheckup();
  }
  @Post('newPets')
  newPets(@Body() body: any) {
    return (this.service as any).newPets(body);
  }

  @Get('newPets')
  getnewPets() {
    return (this.service as any).getnewPets();
  }

}
