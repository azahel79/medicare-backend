import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, ParseUUIDPipe } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { Auth, GetUser } from '../auth/decorators';
import { User } from '../auth/entities/user.entity';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import { AppointmentStatus } from './entities/appointment.entity'; // Importamos el Enum

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) { }

  @Post()
  @Auth()
  create(
    @Body() dto: CreateAppointmentDto,
    @GetUser() user: User
  ) {
    return this.appointmentsService.create(dto, user);
  }

  @Get()
  @Auth(ValidRoles.admin) // Listado global para administración
  findAll() {
    return this.appointmentsService.findAll();
  }

  @Get('my-appointments')
  @Auth()
  findMyAppointments(@GetUser() user: User) {
    return this.appointmentsService.findByUser(user.id);
  }

  // NUEVA: Ruta para que el DOCTOR vea sus citas asignadas
  @Get('doctor-agenda')
  @Auth(ValidRoles.doctor)
  findDoctorAppointments(@GetUser() user: User) {
    // Asumiendo que el ID del User es el que se usa en la relación de la cita
    return this.appointmentsService.findByDoctor(user.id);
  }

  @Patch(':id/status')
  // MEJORA: Ahora el Doctor también puede dar "luz verde" (aceptar/rechazar)
  @Auth(ValidRoles.admin, ValidRoles.doctor)
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('estado') status: AppointmentStatus // Usamos el Enum para validar
  ) {
    return this.appointmentsService.updateStatus(id, status);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin) // Solo el admin borra registros físicos
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.appointmentsService.remove(id);
  }
}