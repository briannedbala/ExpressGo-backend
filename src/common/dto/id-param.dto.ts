import { Matches } from 'class-validator';

export class IdParamDto {
  @Matches(/^[0-9a-fA-F]{24}$/)
  id!: string;
}
