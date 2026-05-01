import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PatientsModule } from './patients/patients.module';
import { DoctorsModule } from './doctors/doctors.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { SpecialtiesModule } from './specialties/specialties.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EnvConfiguration } from './config/env.config';
import { JoiValidationSchema } from './config/joi.validation';
import { ReportsModule } from './reports/reports.module';
import { FilesModule } from './files/files.module';
import { AuthModule } from './auth/auth.module';
import { PrescriptionModule } from './prescription/prescription.module';
import { ScheduleModule } from './schedule/schedule.module';
import { MedicalHistoryModule } from './medical-history/medical-history.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [EnvConfiguration],
      validationSchema: JoiValidationSchema,
    }),


    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST', 'db'),
        port: configService.get<number>('DB_PORT', 3307),
        username: configService.get<string>('DB_USERNAME', 'root'),
        password: configService.get<string>('DB_PASSWORD', 'azagost79'), // 👈 Ahora sí leerá 'root'
        database: configService.get<string>('DB_NAME', 'ClinicaMediCare'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,

        // dropSchema: true,
      }),
    }),


    AuthModule, PatientsModule, DoctorsModule, AppointmentsModule, SpecialtiesModule, ReportsModule, PrescriptionModule, FilesModule, ScheduleModule, MedicalHistoryModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
