import { Module } from '@nestjs/common';
import { PaquetesService } from './paquetes.service';
import { PaquetesController } from './paquetes.controller';

@Module({
  providers: [PaquetesService],
  controllers: [PaquetesController]
})
export class PaquetesModule {}
