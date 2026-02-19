import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

export enum TipoCliente {
  MENSUAL = 'MENSUAL',
  QUINCENAL = 'QUINCENAL',
  OCASIONAL = 'OCASIONAL',
}

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ unique: true, length: 20 })
  identificacion: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column({ length: 100, nullable: true })
  email: string;

  @Column({ type: 'text', nullable: true })
  direccion: string;

  @Column({
    type: 'enum',
    enum: TipoCliente,
    default: TipoCliente.OCASIONAL,
  })
  tipo_cliente: TipoCliente;

  @Column({ default: true })
  activo: boolean;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn({ type: 'timestamp' })
  creado_en: Date;
}