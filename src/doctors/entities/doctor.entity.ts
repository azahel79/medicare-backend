import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, OneToOne } from 'typeorm';
import { Specialty } from '../../specialties/entities/specialty.entity';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { User } from '../../auth/entities/user.entity'; // Importamos User

@Entity({ name: 'medicos' })
export class Doctor {

    @PrimaryGeneratedColumn({ name: 'medico_id' })
    id: number;

    // --- NUEVA RELACIÓN: Vínculo con la cuenta de usuario ---
    @OneToOne(() => User, { eager: true })
    @JoinColumn({ name: 'user_id' }) // Crea la FK user_id en la tabla medicos
    user: User;

    @Column({ length: 100 })
    nombre: string;

    @Column({ length: 100 })
    apellido: string;

    @Column({ length: 20, nullable: true })
    telefono: string;

    @Column({ length: 100, unique: true })
    email: string;

    @Column({ length: 255, nullable: true })
    img: string;

    @Column({ name: 'especialidad_id', nullable: true })
    specialtyId: number;

    @ManyToOne(() => Specialty, (specialty) => specialty.doctors, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
    })
    @JoinColumn({ name: 'especialidad_id' })
    specialty: Specialty;

    @OneToMany(() => Appointment, (appointment) => appointment.doctor)
    appointments: Appointment[];
}