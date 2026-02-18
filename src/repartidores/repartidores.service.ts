import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRepartidorDto } from './dto/create-repartidor.dto';
import { UpdateRepartidorDto } from './dto/update-repartidor.dto';

@Injectable()
export class RepartidoresService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateRepartidorDto) {
    return this.prisma.repartidor.create({
      data,
    });
  }

  findAll() {
    return this.prisma.repartidor.findMany();
  }

  async findOne(id: string) {
    const repartidor = await this.prisma.repartidor.findUnique({ where: { id } });
    if (!repartidor) {
      throw new NotFoundException('Repartidor no encontrado');
    }
    return repartidor;
  }

  async update(id: string, data: UpdateRepartidorDto) {
    await this.ensureExists(id);
    return this.prisma.repartidor.update({ where: { id }, data });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    await this.prisma.$transaction([
      this.prisma.paquete.updateMany({
        where: { repartidorId: id },
        data: { repartidorId: null },
      }),
      this.prisma.repartidor.delete({ where: { id } }),
    ]);
    return { ok: true };
  }

  async getRuta(id: string) {
    const repartidor = await this.findOne(id);
    const entregas = await this.prisma.paquete.findMany({
      where: { repartidorId: id },
      orderBy: { orden: 'asc' },
    });

    const polyline: Array<[number, number]> = [];

    if (repartidor.lat !== null && repartidor.lat !== undefined && repartidor.lng !== null && repartidor.lng !== undefined) {
      polyline.push([repartidor.lat, repartidor.lng]);
    }

    for (const paquete of entregas) {
      polyline.push([paquete.lat, paquete.lng]);
    }

    const origen =
      repartidor.lat !== null && repartidor.lat !== undefined && repartidor.lng !== null && repartidor.lng !== undefined
        ? { lat: repartidor.lat, lng: repartidor.lng }
        : null;

    return { repartidor, origen, entregas, polyline };
  }

  private async ensureExists(id: string) {
    const exists = await this.prisma.repartidor.findUnique({ where: { id }, select: { id: true } });
    if (!exists) {
      throw new NotFoundException('Repartidor no encontrado');
    }
  }
}
