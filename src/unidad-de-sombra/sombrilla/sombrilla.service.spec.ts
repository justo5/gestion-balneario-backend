import { Test, TestingModule } from '@nestjs/testing';
import { SombrillaService } from './sombrilla.service';

describe('SombrillaService', () => {
  let service: SombrillaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SombrillaService],
    }).compile();

    service = module.get<SombrillaService>(SombrillaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
