import { BadRequestException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {


  }

  // src/auth/auth.service.ts
  async create(createUserDto: CreateUserDto) {
    try {
      const { password, ...userData } = createUserDto;

      const user = this.userRepository.create({
        ...userData,
        password: password // <--- Pásalo limpio, sin bcrypt aquí
      });

      await this.userRepository.save(user);

      const { password: _, ...userWithoutPassword } = user;

      return {
        ...userWithoutPassword,
        token: this.getJwtToken({ id: user.id })
      };

    } catch (error) {
      this.handleDBErrors(error);
    }
  }


  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;



    // 1. Buscamos el usuario incluyendo explícitamente el password para la comparación
    const user = await this.userRepository.findOne({
      where: { email },
      select: { id: true, email: true, password: true, fullName: true, roles: true, isActive: true }
    });

    // 2. Error si el correo no existe
    if (!user)
      throw new UnauthorizedException('Credenciales no válidas (email)');

    // 3. Error si el usuario está inactivo (Regla de negocio real)
    if (!user.isActive)
      throw new UnauthorizedException('Usuario inactivo, contacte al administrador');


    // 4. Comparación de hashes
    if (!bcrypt.compareSync(password, user.password))
      throw new UnauthorizedException('Credenciales no válidas (password)');



    // 5. Eliminamos el password del objeto antes de enviarlo al cliente
    const { password: _, ...userWithoutPassword } = user;

    // 6. Retornamos los datos limpios y el token
    return {
      ...userWithoutPassword,
      token: this.getJwtToken({ id: user.id })
    };
  }





  async checkAuthStatus(user: User) {

    return {
      ...user,
      token: this.getJwtToken({ id: user.id })
    };
  }

  private getJwtToken(payload: { id: string }) {
    const token = this.jwtService.sign(payload);
    return token;
  }

  private handleDBErrors(error: any): never {
    // Para MySQL/MariaDB el código de duplicado es 1062
    if (error.code === 'ER_DUP_ENTRY' || error.errno === 1062)
      throw new BadRequestException('El correo ya existe en la base de datos');

    console.log(error);
    throw new InternalServerErrorException('Error no esperado, revisar logs');
  }
}