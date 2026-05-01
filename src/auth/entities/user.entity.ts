import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate, OneToMany } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { Prescription } from '../../prescription/entities/prescription.entity'; // Importación relativa corregida

@Entity({ name: "usuarios" })
export class User {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column({
        length: 255,
        select: false
    })
    password: string;

    @Column({ length: 100 })
    fullName: string;

    @Column('simple-array')
    roles: string[] = ['user']; // 👈 Lo inicializas aquí directamente
    @Column({ default: true })
    isActive: boolean;

    // Relación con Citas
    @OneToMany(
        () => Appointment,
        (appointment) => appointment.patient
    )
    appointments: Appointment[];

    // Relación con Recetas
    @OneToMany(
        () => Prescription,
        (prescription) => prescription.patient
    )
    prescriptions: Prescription[];

    // Hooks para limpiar datos y hashear password
    @BeforeInsert()
    @BeforeUpdate()
    async checkFieldsBefore() {
        // Normalizar email
        this.email = this.email.toLowerCase().trim();

        // Hashear contraseña si se está insertando o cambiando
        if (this.password) {
            this.password = await bcrypt.hash(this.password, 10);
        }
    }
}