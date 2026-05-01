import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from '../appointments/entities/appointment.entity';
import { User } from 'src/auth/entities/user.entity';
import { Doctor } from 'src/doctors/entities/doctor.entity';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepo: Repository<Appointment>,

    @InjectRepository(User)
    private readonly patientRepo: Repository<User>,
    @InjectRepository(Doctor)
    private readonly doctorRepo: Repository<Doctor>,
  ) { }

  // 6. Ranking de Productividad Médica
  async getDoctorProductivity() {
    return await this.appointmentRepo.manager.createQueryBuilder()
      .select([
        "CONCAT('Dr. ', m.nombre, ' ', m.apellido) AS Medico",
        "e.nombre_especialidad AS Especialidad",
        "COUNT(c.id) AS Citas_Atendidas"
      ])
      .from('medicos', 'm')
      .innerJoin('citas', 'c', 'c.medico_id = m.medico_id')
      .innerJoin('especialidades', 'e', 'e.especialidad_id = m.especialidad_id')
      .where("c.estado = :estado", { estado: 'Completada' })
      .groupBy('m.medico_id')
      .orderBy('Citas_Atendidas', 'DESC')
      .getRawMany();
  }

  // 7. Tasa de Ausentismo (Porcentajes)
  async getAbsenceRate() {
    return await this.appointmentRepo.manager.query(`
      SELECT 
        estado, 
        COUNT(*) AS Total,
        ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM citas), 2) AS Porcentaje
      FROM citas
      GROUP BY estado
    `);
  }

  // 8. Pacientes Frecuentes (Lealtad)
  async getFrequentPatients() {
    return await this.appointmentRepo.createQueryBuilder('c')
      .select([
        'u.fullName AS Paciente',
        'u.email AS Email',
        'COUNT(c.id) AS Total_Visitas'
      ])
      .innerJoin('c.patient', 'u')
      .groupBy('u.id')
      .having('Total_Visitas > 1')
      .orderBy('Total_Visitas', 'DESC')
      .getRawMany();
  }

  // 9. Agenda Próximas 48 Horas
  async getUpcomingAgenda() {
    return await this.appointmentRepo.createQueryBuilder('c')
      .select([
        'c.fecha_cita AS fecha',
        'u.fullName AS paciente',
        'u.telefono AS contacto',
        "CONCAT('Dr. ', m.nombre) AS medico"
      ])
      .innerJoin('c.patient', 'u')
      .innerJoin('c.doctor', 'm')
      .where('c.fecha_cita BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 2 DAY)')
      .andWhere("c.estado = :estado", { estado: 'Programada' })
      .orderBy('c.fecha_cita', 'ASC')
      .getRawMany();
  }

  // 10. Medicamentos más recetados
  async getTopMedications() {
    return await this.appointmentRepo.manager.createQueryBuilder()
      .select([
        'medicamento',
        'COUNT(*) AS veces_recetado'
      ])
      .from('recetas', 'r')
      .groupBy('medicamento')
      .orderBy('veces_recetado', 'DESC')
      .limit(10)
      .getRawMany();
  }
}