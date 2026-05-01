import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorsService } from './doctors.service';
import { DoctorsController } from './doctors.controller';
import { Doctor } from './entities/doctor.entity';
import { AuthModule } from '../auth/auth.module'; // Importante
import { User } from 'src/auth/entities/user.entity';

@Module({
  controllers: [DoctorsController],
  providers: [DoctorsService],
  imports: [
    TypeOrmModule.forFeature([Doctor, User]),
    AuthModule, // Habilita la seguridad en este módulo
  ],
  exports: [DoctorsService, TypeOrmModule]
})
export class DoctorsModule { }