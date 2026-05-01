import { v4 as uuid } from 'uuid';

export const fileNamer = (req: Express.Request, file: Express.Multer.File, callback: Function) => {

    if (!file) return callback(new Error('Archivo vacío'), false);

    // Extraemos la extensión de nuevo
    const fileExtension = file.mimetype.split('/')[1];

    // Creamos el nombre único: UUID + extensión
    const fileName = `${uuid()}.${fileExtension}`;

    callback(null, fileName);
}