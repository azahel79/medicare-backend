import { CanActivate, ExecutionContext, Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { User } from '../entities/user.entity';
import { META_ROLES } from '../decorators/role-protected.decorator';

@Injectable()
export class UserRoleGuard implements CanActivate {

    // El Reflector nos permite leer los metadatos (roles) que pusimos con @RoleProtected
    constructor(
        private readonly reflector: Reflector
    ) { }

    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {

        // 1. Obtenemos los roles que la ruta exige
        const validRoles: string[] = this.reflector.get(META_ROLES, context.getHandler());

        // Si la ruta no tiene roles definidos (ej. solo @Auth()), permitimos el paso
        if (!validRoles) return true;
        if (validRoles.length === 0) return true;

        // 2. Obtenemos el usuario de la petición (inyectado previamente por el AuthGuard)
        const req = context.switchToHttp().getRequest();
        const user = req.user as User;

        if (!user)
            throw new BadRequestException('Usuario no encontrado en la petición');

        // 3. Verificamos si el usuario tiene al menos uno de los roles permitidos
        for (const role of user.roles) {
            if (validRoles.includes(role)) {
                return true;
            }
        }

        // 4. Si llegamos aquí, el usuario no tiene permisos
        throw new ForbiddenException(
            `El usuario ${user.fullName} necesita uno de estos roles: [${validRoles}]`
        );
    }
}