import { Module } from '@nestjs/common';
import { NiveauController } from './niveau.controller';
import { NiveauService } from './niveau.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { niveau } from './niveau.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([niveau]),
  ],
  controllers: [NiveauController],
  providers: [NiveauService]
})
export class NiveauModule {}
