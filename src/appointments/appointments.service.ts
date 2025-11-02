// appointments.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { PetsService } from '../pets/pets.service';

export interface Appointment {
  petId: number;
  date: string;
}

@Injectable()
export class AppointmentsService {
  private appointments: (Appointment & { pet: any })[] = [];

  constructor(private petsService: PetsService) {}

  create(appointment: Appointment) {
    const pet = this.petsService.findById(appointment.petId);
    if (!pet) {
      throw new BadRequestException('Mascota no encontrada');
    }

    const apptDate = new Date(appointment.date);
    const today = new Date();

    if (apptDate < today) {
      throw new BadRequestException('No se puede agendar en una fecha pasada');
    }

    const newAppointment = { ...appointment, pet };
    this.appointments.push(newAppointment);
    return newAppointment;
  }

  findAll() {
    return this.appointments;
  }
}
