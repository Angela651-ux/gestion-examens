import { ManyToOne } from "typeorm";
import { Entity, PrimaryGeneratedColumn , Column , JoinColumn , OneToMany} from "typeorm"
import { cycle } from "../cycle/cycle.entity";
import type { Relation } from "typeorm";
import { semestre } from "../semestre/semestre.entity";

@Entity('niveau')
export class niveau {
    @PrimaryGeneratedColumn({name : 'idniveau'})
    idniveau : number;

    @Column({name: 'codeniveau' , unique: true})
    codeniveau : string;

    @Column ({name: 'libeleniveau'})
    libeleniveau : string;

    @ManyToOne(() => cycle, (cycle) => cycle.niveau)

    @JoinColumn({name: 'idcycle' , referencedColumnName:'idcycle'})
    cycle:  Relation<cycle>;

    @OneToMany(()  => semestre, (semestre) => semestre.niveau)
    semestre: Relation<semestre>[]

}