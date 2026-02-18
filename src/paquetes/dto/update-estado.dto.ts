import { IsEnum } from 'class-validator';
import { EstadoPaquete } from '@prisma/client';

export class UpdateEstadoDto {
  @IsEnum(EstadoPaquete)
  estado!: EstadoPaquete;
}
