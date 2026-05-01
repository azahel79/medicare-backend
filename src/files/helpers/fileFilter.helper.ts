export const fileFilter = (req: Express.Request, file: Express.Multer.File, callback: Function) => {

    // Si el archivo no existe
    if (!file) return callback(new Error('Archivo vacío'), false);

    // Obtenemos la extensión del archivo (ej: image/jpeg -> jpeg)
    const fileExtension = file.mimetype.split('/')[1];
    const validExtensions = ['jpg', 'jpeg', 'png', 'gif'];

    // Verificamos si la extensión está en nuestra lista permitida
    if (validExtensions.includes(fileExtension)) {
        return callback(null, true);
    }

    callback(null, false);
}