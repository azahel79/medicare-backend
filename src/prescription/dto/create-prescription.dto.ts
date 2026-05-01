import { IsString, IsNotEmpty, IsOptional, IsInt, MinLength } from 'class-validator';

export class CreatePrescriptionDto {

    @IsInt({ message: 'El ID de la cita debe ser un número entero' })
    @IsNotEmpty({ message: 'El ID de la cita es obligatorio' })
    appointmentId: number;

    @IsString()
    @IsNotEmpty({ message: 'El nombre del medicamento es obligatorio' })
    @MinLength(3, { message: 'El nombre del medicamento es muy corto' })
    medicamento: string;

    @IsString()
    @IsOptional()
    dosis?: string;

    @IsString()
    @IsOptional()
    instrucciones?: string;
}