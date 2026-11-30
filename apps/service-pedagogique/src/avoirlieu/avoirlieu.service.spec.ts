import { Test, TestingModule } from '@nestjs/testing';
import { AvoirlieuService } from './avoirlieu.service';

describe('AvoirlieuService', () => {
  let service: AvoirlieuService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AvoirlieuService],
    }).compile();

    service = module.get<AvoirlieuService>(AvoirlieuService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
