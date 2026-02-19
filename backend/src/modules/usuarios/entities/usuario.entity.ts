import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';

export enum RolUsuario {
  ADMIN = 'ADMIN',
  OPERARIO = 'OPERARIO',
}

/**
 * Entidad Usuario
 * Representa a los usuarios del sistema (administradores y operarios).
 */
@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 50 })
  username: string;

  @Column({ length: 255 })
  @Exclude()
  password: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 100 })
  email: string;

  @Column({
    type: 'enum',
    enum: RolUsuario,
    default: RolUsuario.OPERARIO,
  })
  rol: RolUsuario;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  creado_en: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  actualizado_en: Date;
}