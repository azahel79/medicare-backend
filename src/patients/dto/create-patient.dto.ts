import { IsString, IsNotEmpty, IsOptional, IsDateString, IsIn, IsUUID } from 'class-validator';

export class CreatePatientDto {
    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsString()
    @IsNotEmpty()
    apellido: string;

    @IsDateString()
    @IsNotEmpty()
    fecha_nacimiento: string;

    @IsString()
    @IsIn(['H', 'M', 'O']) // Para validar Género
    genero: string;

    @IsString()
    @IsOptional()
    telefono?: string;

    @IsString()
    @IsOptional()
    direccion?: string;



    @IsUUID()
    user: string
}