import { Test, TestingModule } from '@nestjs/testing';
import { AvoirlieuController } from './avoirlieu.controller';

describe('AvoirlieuController', () => {
  let controller: AvoirlieuController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AvoirlieuController],
    }).compile();

    controller = module.get<AvoirlieuController>(AvoirlieuController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
