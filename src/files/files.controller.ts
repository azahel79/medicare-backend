import { Controller, Post, Get, Param, UploadedFile, UseInterceptors, BadRequestException, Res } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { diskStorage } from 'multer';

import { FilesService } from './files.service';
import { Auth } from '../auth/decorators';
import { ValidRoles } from '../auth/interfaces/valid-roles';
import express from 'express';
import { fileFilter } from './helpers/fileFilter.helper';
import { fileNamer } from './helpers/fileNamer.helper';
@Controller('files')
export class FilesController {
    constructor(private readonly filesService: FilesService) { }

    @Get('doctor/:imageName')
    // Este se deja público para que cualquiera pueda VER la foto del médico en el frontend
    findDoctorImage(
        @Res() res: express.Response,
        @Param('imageName') imageName: string
    ) {
        const path = this.filesService.getStaticDoctorImage(imageName);
        res.sendFile(path);
    }

    @Post('doctor')
    @Auth(ValidRoles.admin) // Solo el Admin puede subir/cambiar fotos de médicos
    @UseInterceptors(FileInterceptor('file', {
        fileFilter: fileFilter,
        storage: diskStorage({
            destination: './static/doctors',
            filename: fileNamer
        })
    }))
    uploadDoctorImage(@UploadedFile() file: Express.Multer.File) {

        if (!file) {
            throw new BadRequestException('Asegúrate de que el archivo es una imagen');
        }

        const secureUrl = `${file.filename}`;
        return { secureUrl };
    }
}