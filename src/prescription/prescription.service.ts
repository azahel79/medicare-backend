import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Prescription } from './entities/prescription.entity';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { User } from '../auth/entities/user.entity';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import { Appointment } from 'src/appointments/entities/appointment.entity';


@Injectable()
export class PrescriptionService {

  constructor(
    @InjectRepository(Prescription)
    private readonly prescriptionRepo: Repository<Prescription>,
    @InjectRepository(Appointment)
    private readonly appointmentRepo: Repository<Appointment>,
  ) { }

  async create(dto: CreatePrescriptionDto, user: User) {
    // 1. Verificar que la cita exista y obtenerla
    const appointment = await this.appointmentRepo.findOne({
      where: { id: dto.appointmentId },
      relations: ['patient'] // Traemos al paciente real de la cita
    });

    if (!appointment) {
      throw new NotFoundException(`La cita con ID ${dto.appointmentId} no existe.`);
    }

    try {
      // 2. Crear la receta ligada a la cita y al paciente real
      const prescription = this.prescriptionRepo.create({
        medicamento: dto.medicamento,
        dosis: dto.dosis,
        instrucciones: dto.instrucciones,
        appointment: appointment,
        patient: appointment.patient, // El paciente es el de la cita, no el doctor que loguea
      });

      // 3. Actualizar el estado de la cita a completada
      appointment.estado = 'completada' as any;
      await this.appointmentRepo.save(appointment);

      return await this.prescriptionRepo.save(prescription);
    } catch (error) {
      throw new BadRequestException('Error al generar la receta.');
    }
  }

  async findAll() {
    return await this.prescriptionRepo.find({
      relations: ['patient', 'appointment'],
    });
  }

  async findByUser(userId: string) {
    return await this.prescriptionRepo.find({
      // Buscamos por el ID del objeto relacionado
      where: {
        patient: { id: userId } as any
      },
      relations: ['appointment'],
    });
  }

  async findOne(id: number, user: User) {
    const prescription = await this.prescriptionRepo.findOne({
      where: { id },
      relations: ['patient', 'appointment'],
    });

    if (!prescription) {
      throw new NotFoundException(`Receta con ID ${id} no encontrada`);
    }

    // Comprobamos roles y propiedad de forma segura
    const isAdmin = user.roles.includes(ValidRoles.admin);

    // Verificamos si existe el paciente y si el ID coincide
    const isOwner = prescription.patient && (prescription.patient.id === user.id);

    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('No tienes permiso para acceder a esta receta.');
    }

    return prescription;
  }

  async remove(id: number) {
    const prescription = await this.prescriptionRepo.findOneBy({ id });
    if (!prescription) throw new NotFoundException(`Receta con ID ${id} no encontrada`);

    await this.prescriptionRepo.remove(prescription);
    return { message: 'Registro eliminado exitosamente' };
  }
}