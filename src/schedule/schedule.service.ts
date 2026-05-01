import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Schedule } from './entities/schedule.entity';
import { CreateScheduleDto } from './dto/create-schedule.dto';

@Injectable()
export class ScheduleService {
  constructor(
    @InjectRepository(Schedule)
    private readonly scheduleRepo: Repository<Schedule>,
  ) { }

  async create(createScheduleDto: CreateScheduleDto) {
    const schedule = this.scheduleRepo.create({
      ...createScheduleDto,
      doctor: { id: createScheduleDto.doctorId } as any
    });
    return await this.scheduleRepo.save(schedule);
  }

  async findByDoctor(doctorId: number) {
    return await this.scheduleRepo.find({
      where: { doctor: { id: doctorId } },
      order: { dia_semana: 'ASC', hora_inicio: 'ASC' }
    });
  }

  async remove(id: number) {
    const schedule = await this.scheduleRepo.findOneBy({ id });
    if (!schedule) throw new NotFoundException('Horario no encontrado');
    return await this.scheduleRepo.remove(schedule);
  }
}