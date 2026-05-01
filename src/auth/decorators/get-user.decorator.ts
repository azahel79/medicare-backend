import { createParamDecorator, ExecutionContext, InternalServerErrorException } from '@nestjs/common';

export const GetUser = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {

        const req = ctx.switchToHttp().getRequest();
        const user = req.user;

        if (!user)
            throw new InternalServerErrorException('Usuario no encontrado en la petición (AuthGuard falta)');

        // Si pasamos un argumento al decorador @GetUser('email'), nos devuelve solo el email
        return (!data) ? user : user[data];
    },
);