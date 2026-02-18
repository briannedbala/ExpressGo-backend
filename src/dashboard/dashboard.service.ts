import { Injectable } from '@nestjs/common';
import { EstadoPaquete } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getEstadisticas() {
    const [total, pendientes, entregados, agrupados] = await Promise.all([
      this.prisma.paquete.count(),
      this.prisma.paquete.count({ where: { estado: EstadoPaquete.PENDIENTE } }),
      this.prisma.paquete.count({ where: { estado: EstadoPaquete.ENTREGADO } }),
      this.prisma.paquete.groupBy({
        by: ['repartidorId'],
        _count: { repartidorId: true },
      }),
    ]);

    const top = agrupados
      .filter((item) => item.repartidorId)
      .sort((a, b) => b._count.repartidorId - a._count.repartidorId)[0];

    const repartidorConMasEnvios = top?.repartidorId
      ? await this.prisma.repartidor.findUnique({ where: { id: top.repartidorId } })
      : null;

    return {
      totalEntregas: total,
      entregasPendientes: pendientes,
      entregasEntregadas: entregados,
      repartidorConMasEnvios,
    };
  }
}
