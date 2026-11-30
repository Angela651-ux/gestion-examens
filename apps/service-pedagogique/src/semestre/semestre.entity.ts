import { Entity , PrimaryGeneratedColumn , Column , ManyToOne , JoinColumn , OneToMany} from "typeorm"
import { niveau } from "../niveau/niveau.entity";
import  type {Relation} from "typeorm"
import { sederouler } from "../sederouler/sederouler.entity";
import { avoirlieu } from "../avoirlieu/avoirlieu.entity";

@Entity('semestre')
export class semestre{
    @PrimaryGeneratedColumn({name : 'idsemestre'})
    idsemestre: number;

    @Column({name:'codesemestre' , unique : true})
    codesemestre : string;

    @Column ({name : 'intitulesemestre'})
    intitulesemestre : string;

    @Column({name: 'typesemestre'})
    typesemestre: string;

    @ManyToOne(() => niveau, (niveau) => niveau.semestre)

    @JoinColumn({name :'idniveau' , referencedColumnName: 'idniveau'})
    niveau: Relation<niveau>;

    @OneToMany(() => sederouler , (sederouler)=>sederouler.semestre)
    sederouler : Relation<sederouler>[]

    @OneToMany(() => avoirlieu, (avoirlieu)=> avoirlieu.semestre)
    avoirlieu : Relation<avoirlieu>[]

}