import{IsNotEmpty , IsEnum , IsString, IsInt, Min} from 'class-validator'

import { Type } from 'class-transformer';
import { PrimaryGeneratedColumn } from 'typeorm';

export enum statuUE{
    OBLIGATOIRE = 'Obligatoire',
    OPTIONNEL = 'optionnel',
    LIBRE = 'libre'
}

export class ueDTO{
    @PrimaryGeneratedColumn()
    idue: number;

    @IsNotEmpty()
    @IsString()
    numue: string;

    @IsNotEmpty()
    @IsString()
    intituleue: string;

    @IsNotEmpty()
    @IsInt()
    credit: number;

    @IsEnum(statuUE)
    typeue: statuUE;


    @Type(()=> Number)
    @IsInt()
    @Min(1)
    idparcours: number;

    @Type(() => Number)
@IsInt()
@Min(1)
idsemestre: number;
    
}