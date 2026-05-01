import { Controller, Get, Param, Delete, ParseIntPipe, Post, Body, Patch } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { Auth, GetUser } from '../auth/decorators';
import { User } from '../auth/entities/user.entity';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import { CreatePatientDto } from './dto/create-patient.dto'; // Asegúrate de tener este DTO
import { UpdatePatientDto } from './dto/update-patient.dto';
@Controller('patients')
@Auth()
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) { }

  @Post()
  @Auth() // Cualquier usuario autenticado puede completar su perfil de paciente
  create(
    @Body() createPatientDto: CreatePatientDto,
    @GetUser() user: User
  ) {
    return this.patientsService.create(createPatientDto);
  }

  @Get()
  @Auth(ValidRoles.admin)
  findAll() {
    return this.patientsService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User
  ) {
    return this.patientsService.findOne(id, user);
  }

  @Patch(':id')
  @Auth()
  update(@Param('id', ParseIntPipe) id: number, @Body() updatePatientDto: UpdatePatientDto) {
    return this.patientsService.update(id, updatePatientDto);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.patientsService.remove(id);
  }
}