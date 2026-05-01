import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateSpecialtyDto {
    @IsString()
    @IsNotEmpty()
    nombre: string; // El nombre que recibirá el servicio

    @IsString()
    @IsOptional()
    descripcion?: string;
}