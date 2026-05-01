import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Doctor } from '../../doctors/entities/doctor.entity';

@Entity({ name: 'especialidades' })
export class Specialty {
    @PrimaryGeneratedColumn({ name: 'especialidad_id' })
    id: number;

    @Column({ name: 'nombre_especialidad', length: 100, unique: true })
    nombre: string;

    @Column({ type: 'text', nullable: true })
    descripcion: string;

    @OneToMany(() => Doctor, (doctor) => doctor.specialty)
    doctors: Doctor[];
}