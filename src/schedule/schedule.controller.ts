import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { Auth } from '../auth/decorators';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import { ScheduleService } from './schedule.service';

@Controller('schedules')
export class ScheduleController {
  constructor(private readonly schedulesService: ScheduleService) { }

  @Post()
  @Auth(ValidRoles.admin) // Solo el admin define horarios
  create(@Body() createScheduleDto: CreateScheduleDto) {
    return this.schedulesService.create(createScheduleDto);
  }

  @Get('doctor/:id')
  // Público: Los pacientes necesitan ver cuándo atiende el doctor
  findByDoctor(@Param('id', ParseIntPipe) id: number) {
    return this.schedulesService.findByDoctor(id);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.schedulesService.remove(id);
  }
}