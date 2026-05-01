import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

// Seguridad
import { Auth, GetUser } from '../auth/decorators';
import { User } from '../auth/entities/user.entity';
import { ValidRoles } from '../auth/interfaces/valid-roles';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) { }

  @Get()
  // Público: Los pacientes deben poder ver a los médicos disponibles
  findAll() {
    return this.doctorsService.findAll();
  }

  @Get(':id')
  // Público: Para ver el detalle de un médico específico
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.doctorsService.findOne(id);
  }

  @Post()
  @Auth(ValidRoles.admin) // Solo el Admin puede dar de alta médicos vinculándolos a un User
  create(@Body() createDoctorDto: CreateDoctorDto) {
    return this.doctorsService.create(createDoctorDto);
  }

  @Patch(':id')
  // Permitimos que el Admin o el propio Médico (si es su perfil) editen la info
  @Auth(ValidRoles.admin, ValidRoles.doctor)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDoctorDto: UpdateDoctorDto,
    @GetUser() user: User // Obtenemos el usuario del token para validar
  ) {
    // Podrías pasar el 'user' al servicio para validar que un médico no edite a otro
    return this.doctorsService.update(id, updateDoctorDto, user);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin) // Solo el administrador puede eliminar médicos
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.doctorsService.remove(id);
  }
}