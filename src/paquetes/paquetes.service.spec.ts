import { validate } from 'class-validator';
import { CreatePaqueteDto } from './dto/create-paquete.dto';
import { Tamano } from '@prisma/client';

describe('CreatePaqueteDto', () => {
  it('invalid lat/lng should fail validation', async () => {
    const dto = new CreatePaqueteDto();
    dto.codigo = 'PK-1';
    dto.direccion = 'Calle 123';
    dto.destinatario = 'Juan Perez';
    dto.tamano = Tamano.CHICO;
    dto.lat = 120;
    dto.lng = -200;

    const errors = await validate(dto);
    const props = errors.flatMap((error) => Object.keys(error.constraints ?? {}));

    expect(props).toContain('max');
  });
});
