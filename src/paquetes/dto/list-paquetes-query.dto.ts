import { IsEnum, IsOptional, IsString, Length, Matches } from 'class-validator';
import { EstadoPaquete, Tamano } from '@prisma/client';

export class ListPaquetesQueryDto {
  @IsOptional()
  @IsString()
  @Length(1, 120)
  search?: string;

  @IsOptional()
  @IsEnum(Tamano)
  tamano?: Tamano;

  @IsOptional()
  @IsEnum(EstadoPaquete)
  estado?: EstadoPaquete;

  @IsOptional()
  @Matches(/^[0-9a-fA-F]{24}$/)
  repartidorId?: string;
}
