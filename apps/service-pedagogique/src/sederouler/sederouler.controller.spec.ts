import { Test, TestingModule } from '@nestjs/testing';
import { SederoulerController } from './sederouler.controller';

describe('SederoulerController', () => {
  let controller: SederoulerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SederoulerController],
    }).compile();

    controller = module.get<SederoulerController>(SederoulerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
