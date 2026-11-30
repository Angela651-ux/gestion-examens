import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { formation } from "../formation/formation.entity";
import type { Relation } from "typeorm";
import { ue } from "../ue/ue.entity";


@Entity('parcours')
export class parcours{
@PrimaryGeneratedColumn({name: 'idparcours'})
idparcours: number;

@Column({name : 'codeparcours' , unique : true})
codeparcours : string;

@Column ({name : 'intituleparcours'})
intituleparcours : string;

@ManyToOne(() => formation, (formation) => formation.parcours)

@JoinColumn({name: 'idformation' , referencedColumnName: 'idformation'})
formation: formation; 

@OneToMany(() => ue, (ue)=>ue.parcours)
ue:Relation<ue>[]

}