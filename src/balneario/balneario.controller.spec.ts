import { Test, TestingModule } from '@nestjs/testing';
import { BalnearioController } from './balneario.controller';
import { BalnearioService } from './balneario.service';

describe('BalnearioController', () => {
  let controller: BalnearioController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BalnearioController],
      providers: [BalnearioService],
    }).compile();

    controller = module.get<BalnearioController>(BalnearioController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
