import { Module } from '@nestjs/common';
import { CycleController } from './cycle.controller';
import { CycleService } from './cycle.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { cycle } from './cycle.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([cycle]),
  ],
  controllers: [CycleController],
  providers: [CycleService]
})
export class CycleModule {}
