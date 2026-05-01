import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientsService } from './patients.service';
import { PatientsController } from './patients.controller';
import { AuthModule } from '../auth/auth.module';
import { User } from '../auth/entities/user.entity';
import { Patient } from './entities/patient.entity';

@Module({
  controllers: [PatientsController],
  providers: [PatientsService],
  imports: [
    // Usamos el repositorio de User porque los pacientes son usuarios con ese rol
    TypeOrmModule.forFeature([User, Patient]),
    AuthModule,
  ],
  exports: [
    TypeOrmModule
  ]
})
export class PatientsModule { }