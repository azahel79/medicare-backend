import { Doctor } from 'src/doctors/entities/doctor.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';




@Entity({ name: 'horarios_medico' })
export class Schedule {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'int' }) // 0 para Domingo, 1 Lunes, etc.
    dia_semana: number;

    @Column({ type: 'time' })
    hora_inicio: string;

    @Column({ type: 'time' })
    hora_fin: string;

    @Column({ type: 'int', default: 30 }) // Duración en minutos
    duracion_cita: number;

    @ManyToOne(() => Doctor, (doctor) => doctor.id, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'medico_id' })
    doctor: Doctor;
}