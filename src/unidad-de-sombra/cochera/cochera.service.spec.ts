import { Test, TestingModule } from '@nestjs/testing';
import { CocheraService } from './cochera.service';

describe('CocheraService', () => {
  let service: CocheraService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CocheraService],
    }).compile();

    service = module.get<CocheraService>(CocheraService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
