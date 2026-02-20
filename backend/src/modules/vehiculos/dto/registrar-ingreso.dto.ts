import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { TipoVehiculo } from '../entities/vehiculo.entity';

export class RegistrarIngresoDto {
  @IsString()
  @IsNotEmpty()
  placa: string;

  @IsEnum(TipoVehiculo)
  tipo_vehiculo: TipoVehiculo;

  @IsOptional()
  @IsString()
  observaciones?: string;
}