import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { TaskStatus, TaskPriority } from '../task.entity';

export class CreateTaskDto {
  @IsString()
  titulo: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsEnum(TaskPriority)
  prioridade?: TaskPriority;

  @IsOptional()
  @IsDateString()
  dataVencimento?: string;
}
