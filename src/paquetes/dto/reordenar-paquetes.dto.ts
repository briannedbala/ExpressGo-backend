import { ArrayMinSize, IsArray, IsInt, Matches, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class ReordenItemDto {
  @Matches(/^[0-9a-fA-F]{24}$/)
  id!: string;

  @IsInt()
  @Type(() => Number)
  @Min(0)
  orden!: number;
}

export class ReordenarPaquetesDto {
  @Matches(/^[0-9a-fA-F]{24}$/)
  repartidorId!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ReordenItemDto)
  ordenes!: ReordenItemDto[];
}
