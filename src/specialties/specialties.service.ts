import { Injectable, NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Specialty } from './entities/specialty.entity';
import { CreateSpecialtyDto } from './dto/create-specialty.dto';
import { UpdateSpecialtyDto } from './dto/update-specialty.dto';

@Injectable()
export class SpecialtiesService {
  constructor(
    @InjectRepository(Specialty)
    private readonly specialtyRepo: Repository<Specialty>,
  ) { }

  async create(createSpecialtyDto: CreateSpecialtyDto) {
    try {
      const specialty = this.specialtyRepo.create(createSpecialtyDto);
      return await this.specialtyRepo.save(specialty);
    } catch (error) {
      // Manejo de error si el nombre de la especialidad ya existe (unique: true)
      if (error.code === 'ER_DUP_ENTRY' || error.errno === 1062) {
        throw new BadRequestException('Esa especialidad ya se encuentra registrada.');
      }
      throw new InternalServerErrorException('Error al crear la especialidad en la base de datos.');
    }
  }

  async findAll() {
    return await this.specialtyRepo.find({
      order: { nombre: 'ASC' } // Los ordena alfabéticamente
    });
  }

  async findOne(id: number) {
    const specialty = await this.specialtyRepo.findOneBy({ id });

    if (!specialty) {
      throw new NotFoundException(`La especialidad con ID ${id} no existe.`);
    }

    return specialty;
  }

  async update(id: number, updateSpecialtyDto: UpdateSpecialtyDto) {
    // Preload busca el registro por ID y le encima los cambios del DTO
    const specialty = await this.specialtyRepo.preload({
      id: id,
      ...updateSpecialtyDto,
    });

    if (!specialty) {
      throw new NotFoundException(`No se puede actualizar: Especialidad con ID ${id} no encontrada.`);
    }

    try {
      return await this.specialtyRepo.save(specialty);
    } catch (error) {
      throw new InternalServerErrorException('Error al actualizar la especialidad.');
    }
  }

  async remove(id: number) {
    const specialty = await this.findOne(id); // Reutilizamos findOne para validar existencia
    await this.specialtyRepo.remove(specialty);

    return { message: `La especialidad '${specialty.nombre}' ha sido eliminada correctamente.` };
  }
}