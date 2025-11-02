import { Module } from '@nestjs/common';
import { OwnersModule } from './owners/owners.module';
import { PetsModule } from './pets/pets.module';
import { TreatmentsModule } from './treatments/treatments.module';
import { AppointmentsModule } from './appointments/appointments.module';

@Module({
  imports: [OwnersModule, PetsModule, TreatmentsModule, AppointmentsModule],
})
export class AppModule {}
