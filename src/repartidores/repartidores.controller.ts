import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { IdParamDto } from '../common/dto/id-param.dto';
import { CreateRepartidorDto } from './dto/create-repartidor.dto';
import { UpdateRepartidorDto } from './dto/update-repartidor.dto';
import { RepartidoresService } from './repartidores.service';

@Controller('repartidores')
export class RepartidoresController {
  constructor(private readonly service: RepartidoresService) {}

  @Post()
  create(@Body() body: CreateRepartidorDto) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param() params: IdParamDto) {
    return this.service.findOne(params.id);
  }

  @Get(':id/ruta')
  getRuta(@Param() params: IdParamDto) {
    return this.service.getRuta(params.id);
  }

  @Patch(':id')
  update(@Param() params: IdParamDto, @Body() body: UpdateRepartidorDto) {
    return this.service.update(params.id, body);
  }

  @Delete(':id')
  remove(@Param() params: IdParamDto) {
    return this.service.remove(params.id);
  }
}
