import { IsString, IsEmail, IsNumber, IsOptional, IsUUID, IsNotEmpty } from 'class-validator';

export class CreateDoctorDto {
    @IsUUID()
    @IsNotEmpty()
    userId: string; // El ID del usuario que será médico

    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsString()
    @IsNotEmpty()
    apellido: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;








    @IsNumber()
    @IsNotEmpty()
    specialtyId: number;

    @IsString()
    @IsOptional()
    img?: string;

    @IsString()
    @IsOptional()
    telefono?: string;
}