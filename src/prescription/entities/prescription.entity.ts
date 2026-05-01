import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { Appointment } from '../../appointments/entities/appointment.entity';

@Entity({ name: "recetas" })
export class Prescription {

    @PrimaryGeneratedColumn()
    id: number;

    @Column('text')
    medicamento: string;

    @Column('text', { nullable: true })
    dosis: string;

    @Column('text', { nullable: true })
    instrucciones: string;

    @CreateDateColumn()
    fecha_creacion: Date;

    // --- ESTA ES LA PROPIEDAD QUE FALTA ---
    @ManyToOne(
        () => User,
        (user) => user.prescriptions,
        { eager: true } // Opcional: para que siempre traiga al paciente al buscar la receta
    )
    patient: User;

    @ManyToOne(
        () => Appointment,
        { nullable: true }
    )
    appointment: Appointment;
}