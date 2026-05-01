import { Module } from '@nestjs/common';
import { FilesService } from './files.service';
import { FilesController } from './files.controller';
import { AuthModule } from '../auth/auth.module'; // Importante para la seguridad

@Module({
  controllers: [FilesController],
  providers: [FilesService],
  imports: [
    AuthModule // Habilita el uso de @Auth()
  ]
})
export class FilesModule { }