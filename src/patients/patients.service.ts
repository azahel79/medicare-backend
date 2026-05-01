import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './entities/patient.entity';
import { User } from '../auth/entities/user.entity';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
  ) { }

  async create(createPatientDto: CreatePatientDto) {
    const userId = createPatientDto.user;

    const existingPatient = await this.patientRepository.findOne({
      where: { user: { id: userId } }
    });

    if (existingPatient) {
      throw new BadRequestException('Este usuario ya tiene un expediente de paciente');
    }

    const patient = this.patientRepository.create({
      ...createPatientDto,
      user: { id: userId }
    });

    // Guardamos el paciente
    const savedPatient = await this.patientRepository.save(patient);

    // Volvemos a buscar para asegurarnos de traer la relación 'user' completa y limpia
    const result = await this.patientRepository.findOne({
      where: { id: savedPatient.id },
      relations: ['user']
    });

    return result;
  }
  async findAll() {
    return await this.patientRepository.find({
      relations: ['user'], // Traemos la info de la cuenta (email, fullName)
    });
  }

  async findOne(id: number, user: User) {
    const patient = await this.patientRepository.findOne({
      where: { id },
      relations: ['user']
    });

    if (!patient) throw new NotFoundException(`Paciente con ID ${id} no encontrado`);

    // Lógica de privacidad: Si no es admin y el user_id de la cuenta no coincide con el del token, bloqueamos
    if (!user.roles.includes(ValidRoles.admin) && patient.user.id !== user.id) {
      throw new ForbiddenException('No tienes permiso para ver este expediente');
    }

    return patient;
  }

  async update(id: number, updatePatientDto: any) {
    // 1. Buscamos el paciente con su relación de usuario
    const patient = await this.patientRepository.findOne({
      where: { id },
      relations: ['user']
    });

    if (!patient) throw new NotFoundException(`Paciente con ID ${id} no encontrado`);

    // 2. Si se intenta cambiar el usuario, validamos que el nuevo no tenga ya un expediente
    if (updatePatientDto.user && updatePatientDto.user !== patient.user.id) {
      const userInUse = await this.patientRepository.findOne({
        where: { user: { id: updatePatientDto.user } }
      });
      if (userInUse) throw new BadRequestException('El nuevo usuario ya tiene un expediente asignado');
    }

    // 3. Preparamos la actualización
    const updatedPatient = await this.patientRepository.preload({
      id: id,
      ...updatePatientDto,
      // Si viene el user ID en el DTO, lo convertimos a objeto para TypeORM
      user: updatePatientDto.user ? { id: updatePatientDto.user } : undefined
    });

    // Validamos que el preload no sea undefined para evitar el error en el .save()
    if (!updatedPatient) throw new NotFoundException(`No se pudo preparar la actualización del paciente ${id}`);

    // 4. Guardamos
    await this.patientRepository.save(updatedPatient);

    // Retornamos el paciente actualizado con su relación limpia
    return this.patientRepository.findOne({
      where: { id },
      relations: ['user']
    });
  }


  async remove(id: number) {
    const patient = await this.patientRepository.findOneBy({ id });
    if (!patient) throw new NotFoundException(`Paciente con ID ${id} no encontrado`);

    // Borrado físico o podrías implementar isActive en la entidad Patient
    await this.patientRepository.remove(patient);
    return { message: 'Expediente eliminado correctamente' };
  }
}