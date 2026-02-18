import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaClient, Tamano } from '@prisma/client';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  const prisma = new PrismaClient();
  const createdPaquetes: string[] = [];
  let repartidorId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    if (createdPaquetes.length > 0) {
      await prisma.paquete.deleteMany({ where: { id: { in: createdPaquetes } } });
    }
    if (repartidorId) {
      await prisma.repartidor.delete({ where: { id: repartidorId } });
    }
    await prisma.$disconnect();
    await app.close();
  });

  it('flujo completo: listar repartidor -> ver ruta -> verificar orden', async () => {
    const repartidorRes = await request(app.getHttpServer())
      .post('/repartidores')
      .send({ nombre: 'Repartidor Test', telefono: '12345678' })
      .expect(201);

    repartidorId = repartidorRes.body.id;

    const paqueteA = await request(app.getHttpServer())
      .post('/paquetes')
      .send({
        codigo: 'PK-100',
        direccion: 'Calle A',
        destinatario: 'Ana',
        tamano: Tamano.CHICO,
        lat: -31.42,
        lng: -64.18,
        orden: 2,
        repartidorId,
      })
      .expect(201);

    const paqueteB = await request(app.getHttpServer())
      .post('/paquetes')
      .send({
        codigo: 'PK-200',
        direccion: 'Calle B',
        destinatario: 'Beto',
        tamano: Tamano.MEDIANO,
        lat: -31.43,
        lng: -64.19,
        orden: 1,
        repartidorId,
      })
      .expect(201);

    createdPaquetes.push(paqueteA.body.id, paqueteB.body.id);

    const rutaRes = await request(app.getHttpServer())
      .get(`/repartidores/${repartidorId}/ruta`)
      .expect(200);

    const ordenes = rutaRes.body.entregas.map((entrega: { orden: number }) => entrega.orden);
    expect(ordenes).toEqual([1, 2]);
  });
});
