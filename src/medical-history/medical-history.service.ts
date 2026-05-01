import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from '../appointments/entities/appointment.entity';
import { Prescription } from '../prescription/entities/prescription.entity';


@Injectable()
export class MedicalHistoryService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepo: Repository<Appointment>,
    @InjectRepository(Prescription)
    private readonly prescriptionRepo: Repository<Prescription>,
  ) { }

  async getPatientHistory(patientId: number) {
    const history = await this.appointmentRepo.find({
      where: {
        patient: { id: patientId } as any,
        estado: 'completada' as any
      },
      relations: ['doctor', 'prescription', 'doctor.specialty'],
      order: { fecha_cita: 'DESC' } // Cambié fecha_cita por date (verifica tu entidad Appointment)
    });

    if (!history || history.length === 0) {
      throw new NotFoundException('No se encontró historial clínico para este paciente.');
    }
    return history.map(item => ({
      fecha: item.fecha_cita, // Verifica si es 'date' o 'fecha_cita' en Appointment
      doctor: `${item.doctor?.nombre || 'N/A'} ${item.doctor?.apellido || ''}`,
      especialidad: item.doctor?.specialty?.nombre || 'General',
      // El '?' evita errores si la cita aún no tiene receta vinculada
      diagnostico: item.prescription?.dosis || 'No registrado',
      tratamiento: item.prescription?.medicamento || 'No registrado',
      indicaciones: item.prescription?.instrucciones || 'Sin instrucciones'
    }));
  }
}