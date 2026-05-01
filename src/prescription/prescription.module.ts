import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prescription } from './entities/prescription.entity';
import { AuthModule } from '../auth/auth.module';
import { PrescriptionsController } from './prescription.controller';
import { PrescriptionService } from './prescription.service';
import { Appointment } from 'src/appointments/entities/appointment.entity';

@Module({
  controllers: [PrescriptionsController],
  providers: [PrescriptionService],
  imports: [
    TypeOrmModule.forFeature([Prescription, Appointment]),
    AuthModule, // Para proteger las recetas
  ],
})
export class PrescriptionModule { }