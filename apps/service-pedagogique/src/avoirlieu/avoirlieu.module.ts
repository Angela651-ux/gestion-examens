import { Module } from '@nestjs/common';
import { AvoirlieuController } from './avoirlieu.controller';
import { AvoirlieuService } from './avoirlieu.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { avoirlieu } from './avoirlieu.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([avoirlieu]),
  ],
  controllers: [AvoirlieuController],
  providers: [AvoirlieuService]
})
export class AvoirlieuModule {}
