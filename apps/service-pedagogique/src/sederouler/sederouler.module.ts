import { Module } from '@nestjs/common';
import { SederoulerService } from './sederouler.service';
import { SederoulerController } from './sederouler.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { sederouler } from './sederouler.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([sederouler]),
  ],
  providers: [SederoulerService],
  controllers: [SederoulerController]
})
export class SederoulerModule {}
