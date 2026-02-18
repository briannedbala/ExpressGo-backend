import { IsEnum, IsNumber, IsOptional, IsString, Length, Matches, Max, Min } from 'class-validator';
import { EstadoPaquete, Tamano } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreatePaqueteDto {
  @IsOptional()
  @IsString()
  @Length(2, 50)
  codigo?: string;

  @IsString()
  @Length(5, 200)
  direccion!: string;

  @IsString()
  @Length(2, 120)
  destinatario!: string;

  @IsEnum(Tamano)
  tamano!: Tamano;

  @IsOptional()
  @IsEnum(EstadoPaquete)
  estado?: EstadoPaquete;

  @IsNumber()
  @Type(() => Number)
  @Min(-90)
  @Max(90)
  lat!: number;

  @IsNumber()
  @Type(() => Number)
  @Min(-180)
  @Max(180)
  lng!: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  orden?: number;

  @IsOptional()
  @Matches(/^[0-9a-fA-F]{24}$/)
  repartidorId?: string;
}
