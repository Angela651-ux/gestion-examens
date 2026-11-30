import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { semestre } from './semestre.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SemestreService {
    constructor(
        @InjectRepository(semestre)
        private readonly semestreRepository : Repository<semestre>
    ){}

    async obtenirSemestre(){
    const semestrerecupere = await this.semestreRepository.find({
        relations:{
            niveau: true
        }
    });

    return semestrerecupere;
    }
}
