import { Controller, Get, Post, Body, Param, ParseIntPipe, Delete } from '@nestjs/common';
// import { PrescriptionsService } from './prescriptions.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';

// Seguridad e Identidad
import { Auth, GetUser } from '../auth/decorators';
import { User } from '../auth/entities/user.entity';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import { PrescriptionService } from './prescription.service';

@Controller('prescriptions')
@Auth() // Protegemos todas las rutas: Nadie sin token puede entrar
export class PrescriptionsController {
  constructor(private readonly prescriptionService: PrescriptionService) { }

  @Post()
  // Un usuario autenticado puede crear su registro de receta/medicamento
  create(
    @Body() createPrescriptionDto: CreatePrescriptionDto,
    @GetUser() user: User // Obtenemos el usuario del token
  ) {
    return this.prescriptionService.create(createPrescriptionDto, user);
  }

  @Get()
  @Auth(ValidRoles.admin) // Solo el Admin puede ver el listado global de recetas
  findAll() {
    return this.prescriptionService.findAll();
  }

  @Get('my-prescriptions')
  // Ruta para que el paciente logueado vea solo sus propias recetas
  findMyPrescriptions(@GetUser() user: User) {
    return this.prescriptionService.findByUser(user.id);
  }

  @Get(':id')
  // Ver una receta específica (El servicio validará que sea dueño o admin)
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User
  ) {
    return this.prescriptionService.findOne(id, user);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin) // Solo el administrador puede eliminar registros de recetas
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.prescriptionService.remove(id);
  }
}