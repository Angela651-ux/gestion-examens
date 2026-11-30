import { Controller } from '@nestjs/common';
import { SemestreService } from './semestre.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller('semestre')
export class SemestreController {
    constructor(private readonly  SemestreService : SemestreService){}

    @MessagePattern({cmd: 'liste_semestre'})
    obtenirSemestre(){
        return this.SemestreService.obtenirSemestre();
    }
}
