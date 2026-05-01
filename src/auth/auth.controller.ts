import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';

// DTOs
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

// Seguridad y Decoradores
import { Auth, GetUser } from './decorators';
import { User } from './entities/user.entity';
import { ValidRoles } from './interfaces/valid-roles';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }

  @Post('login')
  loginUser(@Body() loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto);
  }

  /**
   * Este endpoint sirve para que el Frontend verifique si el token 
   * almacenado sigue siendo válido al recargar la página.
   */
  @Get('check-status')
  @Auth() // Verifica que el token sea válido
  checkAuthStatus(
    @GetUser() user: User
  ) {
    return this.authService.checkAuthStatus(user);
  }

  /**
   * Ruta de prueba para verificar que los roles funcionen.
   * Solo accesible por Administradores.
   */
  @Get('private-admin')
  @Auth(ValidRoles.admin)
  privateRouteAdmin(
    @GetUser() user: User
  ) {
    return {
      ok: true,
      message: 'Tienes acceso de administrador',
      user
    };
  }

  /**
   * Ruta de prueba para verificar que el usuario autenticado
   * puede ver sus propios datos.
   */
  @Get('profile')
  @Auth()
  getUserProfile(
    @GetUser() user: User,
    @GetUser('email') userEmail: string, // Ejemplo de obtener un campo específico
  ) {
    return {
      ok: true,
      user,
      userEmail
    };
  }
}