import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';
import { PdiHeader } from './pdi-header.entity';

@Entity('pdi_item_result')
export class PdiItemResult {
  @PrimaryGeneratedColumn()
  id: number;

  // 👇 Esta parte es CLAVE
  @ManyToOne(() => PdiHeader, (header) => header.items, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'header_id' }) // <- NOMBRE EXACTO DE LA COLUMNA EN MYSQL
  header: PdiHeader;

  @Column()
  codigo: string;

  @Column()
  descripcion: string;

  @Column()
  zona: string;

  @Column()
  resultado: string; // 'OK' | 'NG'

  @Column()
  severidad: string; // 'BAJA' | 'MEDIA' | 'ALTA'

  @Column({ nullable: true })
  comentario?: string;
}
