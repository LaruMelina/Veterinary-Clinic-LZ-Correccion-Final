import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { OwnersService } from './owners.service';

@Controller('owners')
export class OwnersController {
  constructor(private service: OwnersService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: number) {
    return this.service.findById(Number(id));
  }

  @Post('newOwners')
  newOwners(@Body() body: any) {
    return this.service.addOwner(body);
  }

  @Get('newOwners')
  getnewOwners() {
    return this.service.getnewOwners();
  }
}
