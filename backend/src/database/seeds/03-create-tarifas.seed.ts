import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import {
  Tarifa,
  TipoVehiculoTarifa,
  TipoTarifa,
} from '../../modules/parqueadero/entities/tarifa.entity';

/**
 * Seed 03 - Crear Tarifas del Parqueadero
 *
 * CORRECCIÓN: Se usan los enums TipoVehiculoTarifa y TipoTarifa en lugar
 * de strings directos, lo que elimina el error TS2769.
 *
 * Ejecutar: npm run seed:tarifas
 */
export async function createTarifas() {
  console.log('🔧 Iniciando creación de tarifas...');

  const app = await NestFactory.createApplicationContext(AppModule);
  const tarifaRepository = app.get(getRepositoryToken(Tarifa));

  try {
    const count = await tarifaRepository.count();
    if (count > 0) {
      console.log(`⚠️  Ya existen ${count} tarifas. Saltando seed.`);
      await app.close();
      return;
    }

    // ✅ Se tipan explícitamente para que TypeScript los valide
    const tarifasData: Array<{
      tipo_vehiculo: TipoVehiculoTarifa;
      tipo_tarifa: TipoTarifa;
      valor: number;
      tiempo_minimo: number | null;
      activa: boolean;
    }> = [
      // ─── POR HORA ────────────────────────────────────────
      { tipo_vehiculo: TipoVehiculoTarifa.MOTO,      tipo_tarifa: TipoTarifa.HORA,      valor: 2000,   tiempo_minimo: 60,   activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.AUTO,      tipo_tarifa: TipoTarifa.HORA,      valor: 3000,   tiempo_minimo: 60,   activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.CAMIONETA, tipo_tarifa: TipoTarifa.HORA,      valor: 4000,   tiempo_minimo: 60,   activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.CAMION,    tipo_tarifa: TipoTarifa.HORA,      valor: 5000,   tiempo_minimo: 60,   activa: true },
      // ─── POR DÍA ─────────────────────────────────────────
      { tipo_vehiculo: TipoVehiculoTarifa.MOTO,      tipo_tarifa: TipoTarifa.DIA,       valor: 15000,  tiempo_minimo: null, activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.AUTO,      tipo_tarifa: TipoTarifa.DIA,       valor: 25000,  tiempo_minimo: null, activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.CAMIONETA, tipo_tarifa: TipoTarifa.DIA,       valor: 30000,  tiempo_minimo: null, activa: true },
      // ─── MENSUAL ──────────────────────────────────────────
      { tipo_vehiculo: TipoVehiculoTarifa.MOTO,      tipo_tarifa: TipoTarifa.MENSUAL,   valor: 200000, tiempo_minimo: null, activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.AUTO,      tipo_tarifa: TipoTarifa.MENSUAL,   valor: 300000, tiempo_minimo: null, activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.CAMIONETA, tipo_tarifa: TipoTarifa.MENSUAL,   valor: 350000, tiempo_minimo: null, activa: true },
      // ─── QUINCENAL ────────────────────────────────────────
      { tipo_vehiculo: TipoVehiculoTarifa.MOTO,      tipo_tarifa: TipoTarifa.QUINCENAL, valor: 110000, tiempo_minimo: null, activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.AUTO,      tipo_tarifa: TipoTarifa.QUINCENAL, valor: 160000, tiempo_minimo: null, activa: true },
      { tipo_vehiculo: TipoVehiculoTarifa.CAMIONETA, tipo_tarifa: TipoTarifa.QUINCENAL, valor: 190000, tiempo_minimo: null, activa: true },
    ];

    const tarifas = tarifasData.map((t) => tarifaRepository.create(t));
    await tarifaRepository.save(tarifas);

    console.log('✅ Tarifas creadas exitosamente!');
    console.log('');
    console.log('   Por hora:     Moto $2.000 | Auto $3.000 | Camioneta $4.000');
    console.log('   Por día:      Moto $15.000 | Auto $25.000 | Camioneta $30.000');
    console.log('   Mensual:      Moto $200.000 | Auto $300.000 | Camioneta $350.000');
    console.log('   Quincenal:    Moto $110.000 | Auto $160.000 | Camioneta $190.000');
  } catch (error) {
    console.error('❌ Error al crear tarifas:', error);
  } finally {
    await app.close();
  }
}

if (require.main === module) {
  createTarifas();
}