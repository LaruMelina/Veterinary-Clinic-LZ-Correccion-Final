import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PetsService } from '../pets/pets.service';
import { Treatment } from './treatment.interface';

@Injectable()
export class TreatmentsService {
  private treatments: Treatment[] = [];

  constructor(private readonly petsService: PetsService) {}

  create(treatment: { petId: number; description: string; date: string }): Treatment {
    if (!treatment.petId || !treatment.description || !treatment.date) {
      throw new BadRequestException('Missing data: petId, description, and date are required');
    }

    const pet = this.petsService.findById(treatment.petId);
    if (!pet) {
      throw new NotFoundException(`Pet with id ${treatment.petId} not found`);
    }

    const newTreatment: Treatment = {
      id: this.treatments.length + 1,
      petId: treatment.petId,
      description: treatment.description,
      date: new Date(treatment.date),
    };

    this.treatments.push(newTreatment);
    return newTreatment;
  }

  findAll(): Treatment[] {
    return this.treatments;
  }

  findOne(id: number): Treatment | undefined {
    return this.treatments.find((t) => t.id === id);
  }

  historyByPet(id: number): { message?: string; treatments?: Treatment[] } {
    const list = this.treatments.filter((t) => t.petId === id);

    if (list.length === 0) {
      return { message: 'No treatments found for this pet' };
    }

    return { treatments: list };
  }
}
