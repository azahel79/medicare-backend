// src/reports/reports.controller.ts
import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';

// Seguridad
import { Auth } from '../auth/decorators';
import { ValidRoles } from '../auth/interfaces/valid-roles';

@Controller('reports')
@Auth(ValidRoles.admin)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) { }

  // ... (tus Get anteriores)

  @Get('doctor-productivity')
  getDoctorProductivity() {
    return this.reportsService.getDoctorProductivity();
  }

  @Get('absence-rate')
  getAbsenceRate() {
    return this.reportsService.getAbsenceRate();
  }

  @Get('frequent-patients')
  getFrequentPatients() {
    return this.reportsService.getFrequentPatients();
  }

  @Get('upcoming-agenda')
  getUpcomingAgenda() {
    return this.reportsService.getUpcomingAgenda();
  }

  @Get('top-medications')
  getTopMedications() {
    return this.reportsService.getTopMedications();
  }
}