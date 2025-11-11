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
 }

  @Post('newOwners')
  newOwners(@Body() body: any) {
    return (this.service as any).newOwners(body);
  }
  @Get('newOwners')
  getnewOwners() {
    return (this.service as any).getnewOwners();
  }
}
