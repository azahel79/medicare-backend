import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicalHistoryService } from './medical-history.service';
import { MedicalHistoryController } from './medical-history.controller';
import { Appointment } from '../appointments/entities/appointment.entity';
import { Prescription } from '../prescription/entities/prescription.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  // 1. Importamos las entidades necesarias para las consultas
  imports: [
    TypeOrmModule.forFeature([Appointment, Prescription]),
    AuthModule, // Para que funcionen los decoradores @Auth y @GetUser
  ],
  controllers: [MedicalHistoryController],
  providers: [MedicalHistoryService],
  exports: [MedicalHistoryService] // Por si quieres usarlo en otro módulo luego
})
export class MedicalHistoryModule { }