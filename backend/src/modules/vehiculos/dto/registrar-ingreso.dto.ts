import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { TipoVehiculo } from '../entities/vehiculo.entity';

export class RegistrarIngresoDto {
  @IsString()
  @IsNotEmpty()
  placa: string;

  @IsEnum(TipoVehiculo)
  tipo_vehiculo: TipoVehiculo;

  @IsString()
  observaciones?: string;
}