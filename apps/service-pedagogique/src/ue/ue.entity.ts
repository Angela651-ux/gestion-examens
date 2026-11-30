import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn , OneToMany} from "typeorm";
import { parcours } from "../parcours/parcours.entity";
import { ec } from "../ec/ec.entity";
import  type { Relation } from "typeorm"
import { avoirlieu } from "../avoirlieu/avoirlieu.entity";

@Entity('ue')
export class ue{
    @PrimaryGeneratedColumn({name:'idue'})
    idue: number;

    @Column({name: 'numue', unique :true})
    numue: string;

    @Column({name: 'intituleue'})
    intituleue: string;

    @Column({name : 'typeue'})
    typeue : string;

    @Column({name: 'credit'})
    credit: number;

    @ManyToOne(() => parcours, (parcours)=> parcours.ue)

    @JoinColumn({name: 'idparcours' , referencedColumnName:'idparcours'})
    parcours: parcours;

@OneToMany(() => ec, (ec)=>ec.ue)
ec: Relation<ec>[]

@OneToMany(() => avoirlieu , (avoirlieu)=> avoirlieu.ue)
avoirlieu: Relation<avoirlieu>[]
   
}