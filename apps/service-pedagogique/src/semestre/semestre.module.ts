import { Module } from '@nestjs/common';
import { SemestreController } from './semestre.controller';
import { SemestreService } from './semestre.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { semestre } from './semestre.entity';

@Module({
  imports :[
    TypeOrmModule.forFeature([semestre]),
  ],
  controllers: [SemestreController],
  providers: [SemestreService]
})
export class SemestreModule {}
