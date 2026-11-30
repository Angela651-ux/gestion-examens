import { Entity , PrimaryGeneratedColumn , Column , ManyToOne,JoinColumn, OneToMany} from "typeorm";
import { cycle } from "../cycle/cycle.entity";
import { parcours } from "../parcours/parcours.entity";
import type { Relation } from "typeorm";

@Entity('formation')
export class formation {
    @PrimaryGeneratedColumn({name: 'idformation'})
    idformation: number;

    @Column({name:'numformation', unique : true})
    numformation : string;

    @Column ({name: 'domaineformation'})
    domaineformation: string;

    @Column({name: 'mention'})
    mention: string;

    @ManyToOne(() => cycle, (cycle)=>cycle.formation)

    @JoinColumn({name:'idcycle' , referencedColumnName :'idcycle'})
    cycle: cycle;

    @OneToMany(() => parcours,(parcours) => parcours.formation)
    parcours : Relation<parcours>[]
}
