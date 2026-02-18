import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { EstadoPaquete, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaqueteDto } from './dto/create-paquete.dto';
import { ListPaquetesQueryDto } from './dto/list-paquetes-query.dto';
import { ReordenarPaquetesDto } from './dto/reordenar-paquetes.dto';
import { UpdateEstadoDto } from './dto/update-estado.dto';
import { UpdatePaqueteDto } from './dto/update-paquete.dto';

@Injectable()
export class PaquetesService {
	constructor(private prisma: PrismaService) {}

	async create(dto: CreatePaqueteDto) {
		const orden = await this.resolveOrden(dto.repartidorId, dto.orden);
		const codigo = dto.codigo ?? this.generateCodigo();

		return this.prisma.paquete.create({
			data: {
				codigo,
				direccion: dto.direccion,
				destinatario: dto.destinatario,
				tamano: dto.tamano,
				estado: dto.estado ?? EstadoPaquete.PENDIENTE,
				lat: dto.lat,
				lng: dto.lng,
				orden,
				repartidor: dto.repartidorId ? { connect: { id: dto.repartidorId } } : undefined,
			},
		});
	}

	private generateCodigo() {
		const timestamp = Date.now().toString().slice(-6);
		const random = Math.floor(Math.random() * 900 + 100);
		return `EXG-${timestamp}${random}`;
	}

	async findAll(query: ListPaquetesQueryDto) {
		const where: Prisma.PaqueteWhereInput = {
			tamano: query.tamano,
			estado: query.estado,
			repartidorId: query.repartidorId,
		};

		if (query.search) {
			where.OR = [
				{ codigo: { contains: query.search } },
				{ direccion: { contains: query.search } },
				{ destinatario: { contains: query.search } },
			];
		}

		return this.prisma.paquete.findMany({
			where,
			orderBy: [{ repartidorId: 'asc' }, { orden: 'asc' }],
		});
	}

	async findOne(id: string) {
		const paquete = await this.prisma.paquete.findUnique({ where: { id } });
		if (!paquete) {
			throw new NotFoundException('Paquete no encontrado');
		}
		return paquete;
	}

	async update(id: string, dto: UpdatePaqueteDto) {
		await this.ensureExists(id);

		const data: Prisma.PaqueteUpdateInput = {
			codigo: dto.codigo,
			direccion: dto.direccion,
			destinatario: dto.destinatario,
			tamano: dto.tamano,
			estado: dto.estado,
			lat: dto.lat,
			lng: dto.lng,
			orden: dto.orden,
		};

		if (dto.repartidorId === null) {
			data.repartidor = { disconnect: true };
		} else if (dto.repartidorId !== undefined) {
			data.repartidor = { connect: { id: dto.repartidorId } };
		}

		return this.prisma.paquete.update({ where: { id }, data });
	}

	async updateEstado(id: string, dto: UpdateEstadoDto) {
		await this.ensureExists(id);
		return this.prisma.paquete.update({
			where: { id },
			data: { estado: dto.estado },
		});
	}

	async remove(id: string) {
		await this.ensureExists(id);
		return this.prisma.paquete.delete({ where: { id } });
	}

	async reordenar(dto: ReordenarPaquetesDto) {
		const paquetes = await this.prisma.paquete.findMany({
			where: { id: { in: dto.ordenes.map((item) => item.id) }, repartidorId: dto.repartidorId },
			select: { id: true },
		});

		if (paquetes.length !== dto.ordenes.length) {
			throw new BadRequestException('Hay paquetes que no pertenecen al repartidor');
		}

		const updates = dto.ordenes.map((item) =>
			this.prisma.paquete.update({
				where: { id: item.id },
				data: { orden: item.orden },
			}),
		);

		await this.prisma.$transaction(updates);
		return { ok: true };
	}

	private async ensureExists(id: string) {
		const exists = await this.prisma.paquete.findUnique({ where: { id }, select: { id: true } });
		if (!exists) {
			throw new NotFoundException('Paquete no encontrado');
		}
	}

	private async resolveOrden(repartidorId?: string, orden?: number) {
		if (orden !== undefined) {
			return orden;
		}

		if (!repartidorId) {
			return 0;
		}

		const ultimo = await this.prisma.paquete.findFirst({
			where: { repartidorId },
			orderBy: { orden: 'desc' },
			select: { orden: true },
		});

		return ultimo ? ultimo.orden + 1 : 0;
	}
}
