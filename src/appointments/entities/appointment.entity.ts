// src/appointments/entities/appointment.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { Doctor } from '../../doctors/entities/doctor.entity';
import { Prescription } from 'src/prescription/entities/prescription.entity';

// 1. Definimos el Enum con los nuevos estados para el flujo médico
export enum AppointmentStatus {
    PENDIENTE = 'pendiente',
    ACEPTADA = 'aceptada',
    RECHAZADA = 'rechazada',
    CANCELADA = 'cancelada',
    COMPLETADA = 'completada'
}

@Entity({ name: "citas" })
export class Appointment {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'datetime' })
    fecha_cita: Date;

    // 2. Cambiamos el estado para usar el Enum y el default a 'pendiente'
    @Column({
        type: 'varchar',
        length: 20,
        default: AppointmentStatus.PENDIENTE
    })
    estado: string;

    @Column({ type: 'text', nullable: true })
    motivo: string;

    // ... dentro de la clase Appointment
    @OneToOne(() => Prescription, (prescription) => prescription.appointment)
    prescription: Prescription;

    // Relación con el Usuario (Paciente)
    @ManyToOne(() => User, (user) => user.appointments, { eager: true })
    @JoinColumn({ name: 'paciente_id' })
    patient: User;

    // Relación con el Médico
    @ManyToOne(() => Doctor, (doctor) => doctor.appointments, { eager: true })
    @JoinColumn({ name: 'medico_id' })
    doctor: Doctor;
}