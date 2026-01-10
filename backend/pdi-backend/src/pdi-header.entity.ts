import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PdiItemResult } from './pdi-item-result.entity';

@Entity('pdi_header')
export class PdiHeader {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  vin: string;

  @Column()
  modelo: string;

  @Column()
  fecha: Date;

  @Column()
  inspector: string;

  @Column()
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => PdiItemResult, (item) => item.header, {
    cascade: true,
  })
  items: PdiItemResult[];
}

