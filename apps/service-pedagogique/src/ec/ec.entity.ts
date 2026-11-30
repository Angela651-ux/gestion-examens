import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,} from "typeorm";
import  type{ Relation } from "typeorm";

import { ue } from "../ue/ue.entity";

@Entity('ec')
export class ec{
    @PrimaryGeneratedColumn({name: 'idec'})
    idec: number;

    @Column({name: 'numec' , unique : true})
    numec: string;

    @Column({name : 'idenseignant' , unique: true})
    idenseignant: number;

    @Column({name : 'intituleec'})
    intituleec: string;

   
    @ManyToOne(() => ue ,(ue) => ue.ec)

    @JoinColumn({name : 'idue' , referencedColumnName: 'idue'})
    ue: Relation<ue>;
}