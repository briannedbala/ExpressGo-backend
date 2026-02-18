import { IsEnum, IsNumber, IsOptional, IsString, Length, Matches, Max, Min } from 'class-validator';
import { EstadoPaquete, Tamano } from '@prisma/client';
import { Type } from 'class-transformer';

export class UpdatePaqueteDto {
  @IsOptional()
  @IsString()
  @Length(2, 50)
  codigo?: string;

  @IsOptional()
  @IsString()
  @Length(5, 200)
  direccion?: string;

  @IsOptional()
  @IsString()
  @Length(2, 120)
  destinatario?: string;

  @IsOptional()
  @IsEnum(Tamano)
  tamano?: Tamano;

  @IsOptional()
  @IsEnum(EstadoPaquete)
  estado?: EstadoPaquete;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(-90)
  @Max(90)
  lat?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(-180)
  @Max(180)
  lng?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  orden?: number;

  @IsOptional()
  @Matches(/^[0-9a-fA-F]{24}$/)
  repartidorId?: string | null;
}
