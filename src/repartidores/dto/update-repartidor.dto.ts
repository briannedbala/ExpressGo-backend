import { IsIn, IsNumber, IsOptional, IsString, Length, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateRepartidorDto {
  @IsOptional()
  @IsString()
  @Length(2, 100)
  nombre?: string;

  @IsOptional()
  @IsString()
  @Length(6, 30)
  telefono?: string;

  @IsOptional()
  @IsString()
  @Length(2, 80)
  zona?: string;

  @IsOptional()
  @IsString()
  @IsIn(['manana', 'tarde'])
  turno?: 'manana' | 'tarde';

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
}
