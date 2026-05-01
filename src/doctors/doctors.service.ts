import { Injectable, NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './entities/doctor.entity';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { User } from 'src/auth/entities/user.entity';
import { ValidRoles } from 'src/auth/interfaces/valid-roles';
import { ForbiddenException } from '@nestjs/common';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepo: Repository<Doctor>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>
  ) { }

  async create(createDoctorDto: CreateDoctorDto) {
    const { userId, ...doctorData } = createDoctorDto;



    console.log(createDoctorDto);

    // 1. Verificamos si el usuario existe
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) throw new NotFoundException(`Usuario con ID ${userId} no encontrado`);

    // 2. Verificamos si el usuario ya es médico
    const existingDoctor = await this.doctorRepo.findOneBy({ user: { id: userId } });
    if (existingDoctor) throw new BadRequestException('Este usuario ya está registrado como médico');

    try {
      const doctor = this.doctorRepo.create({
        ...doctorData,
        user: user // Vinculamos el objeto usuario completo
      });
      return await this.doctorRepo.save(doctor);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') throw new BadRequestException('El correo ya está registrado');
      throw new InternalServerErrorException('Error al crear el médico');
    }
  }

  async findAll() {
    return await this.doctorRepo.find({
      relations: ['specialty'], // Para que aparezca la especialidad en el listado
      order: { apellido: 'ASC' }
    });
  }

  async findOne(id: number) {
    const doctor = await this.doctorRepo.findOne({
      where: { id },
      relations: ['specialty', 'appointments'] // Cargamos sus relaciones
    });

    if (!doctor) throw new NotFoundException(`Médico con ID ${id} no encontrado`);
    return doctor;
  }

  async update(id: number, updateDoctorDto: UpdateDoctorDto, user: User) {

    // 1. Buscamos el médico con su relación de usuario para validar seguridad
    const doctor = await this.doctorRepo.findOne({
      where: { id },
      relations: ['user']
    });

    if (!doctor) throw new NotFoundException(`Médico con ID ${id} no encontrado`);

    // 2. Seguridad: Si no es admin y no es el dueño del perfil, bloqueamos
    if (!user.roles.includes('admin') && doctor.user.id !== user.id) {
      throw new ForbiddenException('No tienes permiso para editar este perfil médico');
    }

    // 3. Preparamos los cambios
    // En tu doctor.service.ts
    const updatedDoctor = {
      ...doctor,
      ...updateDoctorDto,
      user: updateDoctorDto.userId ? { id: updateDoctorDto.userId } : doctor.user
    };

    // ESTA ES LA KEY: Validamos que updatedDoctor exista antes de guardar
    if (!updatedDoctor) throw new NotFoundException(`No se pudo preparar la actualización del médico ${id}`);

    // 4. Guardamos
    return await this.doctorRepo.save(updatedDoctor);
  }

  async remove(id: number) {
    const doctor = await this.findOne(id);
    await this.doctorRepo.remove(doctor);
    return { message: 'Médico eliminado correctamente' };
  }
}