import { Test, TestingModule } from '@nestjs/testing';
import { SederoulerService } from './sederouler.service';

describe('SederoulerService', () => {
  let service: SederoulerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SederoulerService],
    }).compile();

    service = module.get<SederoulerService>(SederoulerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
