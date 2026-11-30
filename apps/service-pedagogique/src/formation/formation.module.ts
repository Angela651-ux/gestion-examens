import { Module } from '@nestjs/common';
import { FormationController } from './formation.controller';
import { FormationService } from './formation.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { formation } from './formation.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([formation]),
  ],
  controllers: [FormationController],
  providers: [FormationService]
})
export class FormationModule {}
