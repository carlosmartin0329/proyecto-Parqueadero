import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IsString, IsNotEmpty, IsEmail, IsOptional, IsBoolean } from 'class-validator';
import { Configuracion } from './entities/configuracion.entity';

export class UpdateConfiguracionDto {
  @IsString()
  @IsNotEmpty()
  nombre_parqueadero: string;

  @IsString()
  @IsOptional()
  logo?: string; // Base64

  @IsString()
  @IsOptional()
  nit?: string;

  @IsString()
  @IsOptional()
  direccion?: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  moneda?: string;

  @IsString()
  @IsOptional()
  mensaje_ticket?: string;

  @IsBoolean()
  @IsOptional()
  imprimir_logo_ticket?: boolean;
}

@Injectable()
export class ConfiguracionService {
  constructor(
    @InjectRepository(Configuracion)
    private readonly configuracionRepository: Repository<Configuracion>,
  ) {}

  /**
   * Obtener la configuración actual del sistema
   * Si no existe, crea una configuración por defecto
   */
  async getConfiguracion(): Promise<Configuracion> {
    let config = await this.configuracionRepository.findOne({
      where: {},
      order: { id: 'DESC' },
    });

    // Si no existe configuración, crear una por defecto
    if (!config) {
      config = this.configuracionRepository.create({
        nombre_parqueadero: 'Sistema de Parqueadero',
        moneda: 'COP',
        imprimir_logo_ticket: true,
      });
      await this.configuracionRepository.save(config);
    }

    return config;
  }

  /**
   * Actualizar la configuración del sistema
   */
  async updateConfiguracion(dto: UpdateConfiguracionDto): Promise<Configuracion> {
    let config = await this.configuracionRepository.findOne({
      where: {},
      order: { id: 'DESC' },
    });

    if (!config) {
      // Si no existe, crear nueva
      config = this.configuracionRepository.create(dto);
    } else {
      // Si existe, actualizar
      Object.assign(config, dto);
    }

    return this.configuracionRepository.save(config);
  }

  /**
   * Actualizar solo el logo
   */
  async updateLogo(logoBase64: string): Promise<Configuracion> {
    let config = await this.getConfiguracion();
    config.logo = logoBase64;
    return this.configuracionRepository.save(config);
  }

  /**
   * Eliminar el logo
   */
  async deleteLogo(): Promise<Configuracion> {
    let config = await this.getConfiguracion();
    config.logo = null;
    return this.configuracionRepository.save(config);
  }
}