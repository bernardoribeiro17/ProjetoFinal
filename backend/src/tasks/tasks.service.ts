import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus, TaskPriority } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private tasksRepo: Repository<Task>,
  ) {}

  create(userId: string, dto: CreateTaskDto) {
    const task = this.tasksRepo.create({ ...dto, userId });
    return this.tasksRepo.save(task);
  }

  async findAll(userId: string, status?: TaskStatus, prioridade?: TaskPriority) {
    const where: any = { userId };
    if (status) where.status = status;
    if (prioridade) where.prioridade = prioridade;
    return this.tasksRepo.find({ where, order: { criadoEm: 'DESC' } });
  }

  async findOne(userId: string, id: string) {
    const task = await this.tasksRepo.findOne({ where: { id, userId } });
    if (!task) throw new NotFoundException('Tarefa não encontrada');
    return task;
  }

  async update(userId: string, id: string, dto: UpdateTaskDto) {
    const task = await this.findOne(userId, id);
    Object.assign(task, dto);
    return this.tasksRepo.save(task);
  }

  async remove(userId: string, id: string) {
    const task = await this.findOne(userId, id);
    await this.tasksRepo.remove(task);
    return { removido: true };
  }

  async dashboard(userId: string) {
    const tasks = await this.tasksRepo.find({ where: { userId } });
    const total = tasks.length;
    const porStatus = Object.values(TaskStatus).reduce((acc, s) => {
      acc[s] = tasks.filter((t) => t.status === s).length;
      return acc;
    }, {} as Record<string, number>);
    const porPrioridade = Object.values(TaskPriority).reduce((acc, p) => {
      acc[p] = tasks.filter((t) => t.prioridade === p).length;
      return acc;
    }, {} as Record<string, number>);
    return { total, porStatus, porPrioridade };
  }
}
