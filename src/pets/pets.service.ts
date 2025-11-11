import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class PetsService {
  private pets = [
    {
      id: 1,
      ownerId: 1,
      name: 'Rex',
      species: 'Perro',
      age: 5,
      lastVisit: '2024-12-10',
      vaccines: ['Rabia', 'Moquillo'],
    },
    {
      id: 2,
      ownerId: 2,
      name: 'Mishi',
      species: 'Gato',
      age: 3,
      lastVisit: '2025-01-05',
      vaccines: ['Triple Felina'],
    },
    {
      id: 3,
      ownerId: 3,
      name: 'Bola',
      species: 'Hámster',
      age: 1,
      lastVisit: '2025-03-15',
      vaccines: [],
    },
    {
      id: 4,
      ownerId: 4,
      name: 'Nube',
      species: 'Conejo',
      age: 2,
      lastVisit: '2024-11-20',
      vaccines: ['Mixomatosis'],
    },
  ];

  private newPets: any[] = [];

  constructor() {}

  findAll() {
    return this.pets;
  }

  findById(id: number) {
    const pet = this.pets.find((p) => p.id === id);
    if (!pet) throw new NotFoundException('Pet not found');
    return pet;
  }

  findPendingCheckup() {
    const today = new Date();
    return this.pets.filter((p) => {
      const last = new Date(p.lastVisit);
      const diff =
        (today.getTime() - last.getTime()) / (1000 * 3600 * 24 * 365);
      return diff >= 1;
    });
  }

  addPet(body: any) {
    this.newPets.push(body);
    return body;
  }

  getnewPets() {
    return this.newPets;
  }
}
