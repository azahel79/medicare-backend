import { join } from 'path';
import { existsSync } from 'fs';
import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class FilesService {

    getStaticDoctorImage(imageName: string) {
        // Construimos la ruta a la carpeta donde están las fotos
        const path = join(__dirname, '../../static/doctors', imageName);

        // Si no existe la imagen, lanzamos error
        if (!existsSync(path)) {
            throw new BadRequestException(`No se encontró médico con la imagen ${imageName}`);
        }

        return path;
    }
}