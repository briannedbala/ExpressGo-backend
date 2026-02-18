import { RepartidoresController } from './repartidores.controller';
import { RepartidoresService } from './repartidores.service';

describe('RepartidoresController', () => {
  it('should be defined', () => {
    const service = {} as RepartidoresService;
    const controller = new RepartidoresController(service);
    expect(controller).toBeDefined();
  });
});
