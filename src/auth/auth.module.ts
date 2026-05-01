import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

import { AuthService } from './auth.service';

import { User } from './entities/user.entity';
import { JwtStrategy } from './strategies/jwt.strategy';
import { AuthController } from './auth.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  imports: [
    ConfigModule,
    // Registramos la entidad User para que TypeORM pueda usar el repositorio
    TypeOrmModule.forFeature([User]),

    // Configuramos Passport para que use la estrategia JWT por defecto
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // Configuración del módulo de JWT
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: 'TuPalabraSecretaSuperSegura', // Usa la misma que en JwtStrategy
        signOptions: {
          expiresIn: '2h', // El token expirará en 2 horas
        },
      }),
    }),
  ],
  exports: [
    TypeOrmModule,
    JwtStrategy,
    PassportModule,
    JwtModule,
    AuthModule
  ],

})
export class AuthModule { }