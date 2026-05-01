import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentsService } from './appointments.service';
import { AppointmentsController } from './appointments.controller';
import { Appointment } from './entities/appointment.entity';
import { AuthModule } from '../auth/auth.module';
import { Type } from 'class-transformer';

@Module({
  controllers: [AppointmentsController],
  providers: [AppointmentsService],
  imports: [
    TypeOrmModule.forFeature([Appointment]),
    AuthModule, // <--- Agrégalo aquí para habilitar la seguridad
  ],
  exports: [TypeOrmModule]
})
export class AppointmentsModule { }