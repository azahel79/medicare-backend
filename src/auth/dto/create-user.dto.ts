import { IsEmail, IsString, MinLength, MaxLength, Matches, IsArray, IsOptional } from 'class-validator';

export class CreateUserDto {

    @IsString()
    @MinLength(3)
    fullName: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    @MaxLength(50)
    @Matches(/(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'La contraseña debe tener una letra mayúscula, una minúscula y un número'
    })
    password: string;



    @IsString({ each: true })
    @IsArray()
    @IsOptional()
    roles?: string[];
}