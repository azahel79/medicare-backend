import { IsString, IsNotEmpty, IsInt, IsDateString, IsOptional, IsEnum } from 'class-validator';
import { AppointmentStatus } from '../entities/appointment.entity'; // Importa el Enum que creamos

export class CreateAppointmentDto {

    @IsDateString({}, { message: 'La fecha_cita debe ser una fecha válida en formato ISO (ej: 2026-04-25T09:00:00Z)' })
    @IsNotEmpty({ message: 'La fecha de la cita es obligatoria' })
    fecha_cita: string;

    @IsString()
    @IsOptional()
    motivo?: string;

    // Quitamos patientId porque se saca del Token (@GetUser) en el controlador

    @IsInt({ message: 'El doctorId debe ser un número entero' })
    @IsNotEmpty({ message: 'El ID del médico es obligatorio' })
    doctorId: number;

    @IsOptional()
    @IsEnum(AppointmentStatus, {
        message: 'El estado solo puede ser: pendiente, aceptada, rechazada, cancelada o completada',
    })
    estado?: string;
}