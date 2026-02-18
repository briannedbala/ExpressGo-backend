import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { IdParamDto } from '../common/dto/id-param.dto';
import { CreatePaqueteDto } from './dto/create-paquete.dto';
import { ListPaquetesQueryDto } from './dto/list-paquetes-query.dto';
import { ReordenarPaquetesDto } from './dto/reordenar-paquetes.dto';
import { UpdateEstadoDto } from './dto/update-estado.dto';
import { UpdatePaqueteDto } from './dto/update-paquete.dto';
import { PaquetesService } from './paquetes.service';

@Controller('paquetes')
export class PaquetesController {
	constructor(private readonly service: PaquetesService) {}

	@Post()
	create(@Body() body: CreatePaqueteDto) {
		return this.service.create(body);
	}

	@Get()
	findAll(@Query() query: ListPaquetesQueryDto) {
		return this.service.findAll(query);
	}

	@Get(':id')
	findOne(@Param() params: IdParamDto) {
		return this.service.findOne(params.id);
	}

	@Patch('reordenar')
	reordenar(@Body() body: ReordenarPaquetesDto) {
		return this.service.reordenar(body);
	}

	@Patch(':id')
	update(@Param() params: IdParamDto, @Body() body: UpdatePaqueteDto) {
		return this.service.update(params.id, body);
	}

	@Patch(':id/estado')
	updateEstado(@Param() params: IdParamDto, @Body() body: UpdateEstadoDto) {
		return this.service.updateEstado(params.id, body);
	}

	@Delete(':id')
	remove(@Param() params: IdParamDto) {
		return this.service.remove(params.id);
	}
}
