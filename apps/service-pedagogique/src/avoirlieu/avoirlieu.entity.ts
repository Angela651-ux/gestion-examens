import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import type { Relation } from 'typeorm';

import { ue } from '../ue/ue.entity';
import { semestre } from '../semestre/semestre.entity';

@Entity('avoirlieu')
export class avoirlieu {

  @PrimaryGeneratedColumn()
  idavoirlieu: number;

  @ManyToOne(() => ue)
  @JoinColumn({ name: 'idue' })
  ue:Relation<ue>;

  @ManyToOne(() => semestre)
  @JoinColumn({ name: 'idsemestre' })
  semestre: Relation<semestre>;
}