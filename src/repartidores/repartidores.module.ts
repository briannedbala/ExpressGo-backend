import { Module } from '@nestjs/common';
import { RepartidoresService } from './repartidores.service';
import { RepartidoresController } from './repartidores.controller';

@Module({
  providers: [RepartidoresService],
  controllers: [RepartidoresController]
})
export class RepartidoresModule {}
