import { Test, TestingModule } from '@nestjs/testing';
import { CocheraController } from './cochera.controller';
import { CocheraService } from './cochera.service';

describe('CocheraController', () => {
  let controller: CocheraController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CocheraController],
      providers: [CocheraService],
    }).compile();

    controller = module.get<CocheraController>(CocheraController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
