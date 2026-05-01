import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';

// Importa las Entidades que usas en el Service
import { Appointment } from '../appointments/entities/appointment.entity';
import { User } from '../auth/entities/user.entity';
import { Doctor } from '../doctors/entities/doctor.entity';

// Importa los Módulos dueños de esas entidades
import { AuthModule } from '../auth/auth.module';
import { AppointmentsModule } from '../appointments/appointments.module';
import { DoctorsModule } from '../doctors/doctors.module';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    // Opción más segura: Registra las entidades aquí mismo para Reportes
    TypeOrmModule.forFeature([Appointment, User, Doctor]),
    // Importa los módulos para heredar sus configuraciones/guards
    AuthModule,
    AppointmentsModule,
    DoctorsModule,
  ],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule { }

