import { PaquetesController } from './paquetes.controller';
import { PaquetesService } from './paquetes.service';

describe('PaquetesController', () => {
  it('should be defined', () => {
    const service = {} as PaquetesService;
    const controller = new PaquetesController(service);
    expect(controller).toBeDefined();
  });
});
