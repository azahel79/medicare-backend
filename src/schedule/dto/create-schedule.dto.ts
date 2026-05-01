import { IsInt, IsString, Min, Max, Matches, IsNotEmpty } from 'class-validator';

export class CreateScheduleDto {

    @IsInt()
    @Min(0) @Max(6) // 0=Domingo, 1=Lunes... 6=Sábado
    dia_semana: number;

    @IsString()
    @Matches(/^([01]\d|2[0-3]):?([0-5]\d)$/, { message: 'Formato de hora debe ser HH:mm' })
    hora_inicio: string;

    @IsString()
    @Matches(/^([01]\d|2[0-3]):?([0-5]\d)$/, { message: 'Formato de hora debe ser HH:mm' })
    hora_fin: string;

    @IsInt()
    @Min(10) // Mínimo 10 minutos por cita
    duracion_cita: number;

    @IsInt()
    @IsNotEmpty()
    doctorId: number;
}