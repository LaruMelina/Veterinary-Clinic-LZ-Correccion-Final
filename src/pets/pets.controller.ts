import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { PetsService } from './pets.service';

@Controller('pets')
export class PetsController {
  constructor(private service: PetsService) {}

  @Post('newPets')
  newPets(@Body() body: any) {
    return this.service.addPet(body);
  }

  @Get('newPets')
  getnewPets() {
    return this.service.getnewPets();
  }

  @Get('pending/checkup')
  pending() {
    return this.service.findPendingCheckup();
  }

  @Get(':id')
  findById(@Param('id') id: number) {
    return this.service.findById(Number(id));
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
