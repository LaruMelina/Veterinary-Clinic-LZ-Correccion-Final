import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class OwnersService {
  private owners = [
    { id: 1, name: 'Ana López', phone: '123456789' },
    { id: 2, name: 'Carlos Pérez', phone: '987654321' },
    { id: 3, name: 'Lucía Gómez', phone: '456789123' },
    { id: 4, name: 'Tomás Díaz', phone: '741852963' },
  ];

  findAll() {
    return this.owners;
  }

  findById(id: number) {
    const owner = this.owners.find((o) => o.id === id);
    if (!owner) throw new NotFoundException('Owner not found');
    return owner;
  }

  private newOwners: any[] = [];

addOwner(body: any) {
  this.newOwners.push(body);
  return body;
}

getnewOwners() {
    return this.newOwners;
  }
}
