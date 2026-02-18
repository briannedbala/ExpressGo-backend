import { Matches } from 'class-validator';

export class RepartidorIdParamDto {
  @Matches(/^[0-9a-fA-F]{24}$/)
  repartidorId!: string;
}
