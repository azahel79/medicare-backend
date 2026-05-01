import { Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, JoinColumn } from 'typeorm';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { User } from '../../auth/entities/user.entity'; // Importamos User

@Entity({ name: "pacientes" })
export class Patient {

    @PrimaryGeneratedColumn({ name: 'paciente_id' })
    id: number;

    // --- NUEVA RELACIÓN: Conexión con la cuenta de usuario ---
    @OneToOne(() => User, { eager: false }) // eager: true para traer los datos del usuario siempre
    @JoinColumn({ name: 'user_id' }) // Crea la FK user_id en la tabla pacientes
    user: User;

    @Column({ length: 100 })
    nombre: string;

    @Column({ length: 100 })
    apellido: string;

    @Column({ type: 'date' })
    fecha_nacimiento: Date;

    @Column({ type: 'char', length: 1, nullable: true })
    genero: string;

    @Column({ length: 20, nullable: true })
    telefono: string;

    @Column({ type: 'text', nullable: true })
    direccion: string;

    // Relación con Citas
    @OneToMany(() => Appointment, (appointment) => appointment.patient)
    appointments: Appointment[];
}