import { Entity , PrimaryGeneratedColumn , Column , ManyToMany , JoinColumn } from "typeorm"
import type { Relation } from "typeorm";
import { cycle } from "../cycle/cycle.entity";
import { semestre } from "../semestre/semestre.entity";

@Entity('sederouler')
export class sederouler{
    @PrimaryGeneratedColumn({name: 'id'})
    id: number;

    @ManyToMany(() => cycle , (cycle)=>cycle.sederouler)

    @JoinColumn({name: 'idcycle' , referencedColumnName: 'idcycle'})
    cycle: Relation <cycle>; 

    @ManyToMany(() => semestre , (semestre) =>semestre.sederouler)

    @JoinColumn({name: 'idsemestre' , referencedColumnName: 'idsemestre'})
    semestre: Relation <semestre>; 

    @Column({name: 'anneruniversitaire'})
    anneruniversitaire : string;
}