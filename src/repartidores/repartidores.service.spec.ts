import { validate } from 'class-validator';
import { CreateRepartidorDto } from './dto/create-repartidor.dto';

describe('CreateRepartidorDto', () => {
  it('short name should fail validation', async () => {
    const dto = new CreateRepartidorDto();
    dto.nombre = 'A';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });
});
