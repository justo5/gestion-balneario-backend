import { Test, TestingModule } from '@nestjs/testing';
import { SombrillaController } from './sombrilla.controller';
import { SombrillaService } from './sombrilla.service';

describe('SombrillaController', () => {
  let controller: SombrillaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SombrillaController],
      providers: [SombrillaService],
    }).compile();

    controller = module.get<SombrillaController>(SombrillaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
