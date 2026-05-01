import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment, AppointmentStatus } from './entities/appointment.entity'; // Importamos el Enum
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepo: Repository<Appointment>,
  ) { }

  async findAll() {
    return await this.appointmentRepo.find({
      relations: ['patient', 'doctor', 'doctor.user'], // Ajustado para ver quién es el médico
      order: { fecha_cita: 'DESC' }
    });
  }

  async create(dto: CreateAppointmentDto, user: User) {
    const newAppointment = this.appointmentRepo.create({
      fecha_cita: dto.fecha_cita,
      motivo: dto.motivo,
      estado: AppointmentStatus.PENDIENTE, // Forzamos que nazca como pendiente
      patient: { id: user.id as any },
      doctor: { id: dto.doctorId }
    });

    return await this.appointmentRepo.save(newAppointment);
  }

  // Citas del PACIENTE
  async findByUser(userId: string) {
    return await this.appointmentRepo.find({
      where: { patient: { id: userId as any } },
      relations: ['doctor', 'doctor.user'],
    });
  }

  // NUEVO: Citas del DOCTOR (La Agenda)
  async findByDoctor(userId: string) {
    return await this.appointmentRepo.find({
      where: {
        doctor: {
          // Asegúrate que en tu entidad Doctor la relación se llame 'user'
          // Si se llama 'usuario', cambia 'user' por 'usuario'
          user: { id: userId }
        }
      } as any, // El 'as any' quita el error de profundidad de TS si las entidades están muy anidadas
      relations: ['patient', 'doctor', 'doctor.user'],
      order: { fecha_cita: 'ASC' }
    });
  }
  async updateStatus(id: number, status: AppointmentStatus) {
    // 1. Validamos que el estado mandado sea uno de los permitidos
    if (!Object.values(AppointmentStatus).includes(status)) {
      throw new BadRequestException(`El estado "${status}" no es válido`);
    }

    const appointment = await this.appointmentRepo.preload({
      id,
      estado: status
    });

    if (!appointment) throw new NotFoundException(`Cita con ID ${id} no encontrada`);

    return this.appointmentRepo.save(appointment);
  }

  // NUEVO: Borrado (para completar el CRUD)
  async remove(id: number) {
    const appointment = await this.appointmentRepo.findOneBy({ id });
    if (!appointment) throw new NotFoundException(`Cita con ID ${id} no encontrada`);

    await this.appointmentRepo.remove(appointment);
    return { message: `Cita ${id} eliminada correctamente` };
  }
}