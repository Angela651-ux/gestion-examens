import {Entity , PrimaryGeneratedColumn, Column , OneToOne} from 'typeorm'

@Entity('etablissement')
export class etablissement{
    @PrimaryGeneratedColumn({name: 'idetablissement'})
    idetablissement : number;

    @Column({name: 'codeetabliss' , unique :true})
    codeetabliss: string;

    @Column({name: 'nometablissement'})
    nometablissement: string;

    @Column({name: 'adretablissement'})
    adretablissement: string;

    @Column({name :'emailetablissement', unique: true})
    emailetablissement: string;

   
}
