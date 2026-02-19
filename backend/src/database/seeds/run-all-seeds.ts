import { createAdmin } from './01-create-admin.seed';
import { createPuestos } from './02-create-puestos.seed';
import { createTarifas } from './03-create-tarifas.seed';

/**
 * Script maestro que ejecuta todos los seeds en orden
 * 
 * Ejecutar: npm run seed y si no funciona usa este: npx ts-node src/database/seeds/01-create-admin.seed.ts

 */
async function runAllSeeds() {
  console.log('');
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║                                                      ║');
  console.log('║   🌱 INICIALIZANDO BASE DE DATOS                    ║');
  console.log('║                                                      ║');
  console.log('╚══════════════════════════════════════════════════════╝');
  console.log('');

  try {
    await createAdmin();
    console.log('');
    
    await createPuestos();
    console.log('');
    
    await createTarifas();
    console.log('');

    console.log('╔══════════════════════════════════════════════════════╗');
    console.log('║                                                      ║');
    console.log('║   ✅ BASE DE DATOS INICIALIZADA EXITOSAMENTE        ║');
    console.log('║                                                      ║');
    console.log('╚══════════════════════════════════════════════════════╝');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error ejecutando seeds:', error);
    process.exit(1);
  }
}

runAllSeeds();