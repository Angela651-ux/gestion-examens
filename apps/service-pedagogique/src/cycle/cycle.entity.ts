import { Entity , PrimaryGeneratedColumn , Column , OneToMany} from "typeorm"

import type { Relation } from "typeorm";
import { formation } from "../formation/formation.entity";
import { niveau } from "../niveau/niveau.entity";
import { sederouler } from "../sederouler/sederouler.entity";

@Entity('cycle')
export class cycle {
    @PrimaryGeneratedColumn({name: 'idcycle'})
    idcycle: number;

    @Column({name: 'numcycle' , unique: true})
    numcycle: string;

    @Column({name: 'intitulecycle'})
    intitulecycle : string;

    @Column({name:'dureecycle'})
    dureecycle: string;

    @Column({name: 'diplome'})
    diplome: string ;

    @OneToMany(() => formation, (formation)=> formation.cycle)
    formation: Relation<formation>[]

    @OneToMany(() => niveau , (niveau) => niveau.cycle)
    niveau : Relation<niveau>[]

    @OneToMany(() => sederouler, (sederouler)=> sederouler.cycle)
    sederouler: Relation<sederouler>[]

}