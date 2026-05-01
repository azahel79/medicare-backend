import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { MedicalHistoryService } from './medical-history.service';
import { Auth } from '../auth/decorators';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import { User } from '../auth/entities/user.entity';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('medical-history')
export class MedicalHistoryController {
  constructor(private readonly historyService: MedicalHistoryService) { }

  @Get(':patientId')
  @Auth(ValidRoles.admin, ValidRoles.doctor) // Solo personal autorizado
  getHistory(@Param('patientId', ParseIntPipe) id: number) {
    return this.historyService.getPatientHistory(id);
  }

  @Get('my-history')
  @Auth(ValidRoles.paciente) // El paciente puede ver el suyo propio
  getMyHistory(@GetUser() user: User) {
    return this.historyService.getPatientHistory(+user.id);
  }
}