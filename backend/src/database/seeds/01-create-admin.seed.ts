import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';

import { Usuario, RolUsuario } from '../../modules/usuarios/entities/usuario.entity';

/**
 * Seed 01 - Crear usuario administrador inicial
 *
 * ✅ FIX: se importa RolUsuario desde la entidad y se usa RolUsuario.ADMIN
 * en vez del string literal 'ADMIN'. TypeScript exige esto cuando el campo
 * tiene tipo "enum" en la entidad.
 *
 * Ejecutar: npm run seed:admin
 */
export async function createAdmin() {
  console.log('🔧 Iniciando seed de administrador...');

  const app = await NestFactory.createApplicationContext(AppModule);
  const usuarioRepository = app.get(getRepositoryToken(Usuario));

  try {
    // Verificar si ya existe
    const adminExistente = await usuarioRepository.findOne({
      where: { username: 'admin' },
    });

    if (adminExistente) {
      console.log('⚠️  El usuario admin ya existe. Saltando seed.');
      await app.close();
      return;
    }

    // Hashear contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('admin123', salt);

    // ✅ FIX: usar el enum, no el string
    const admin = usuarioRepository.create({
      username: 'admin',
      password: passwordHash,
      nombre: 'Administrador del Sistema',
      email: 'admin@parqueadero.com',
      rol: RolUsuario.ADMIN,    // ✅ antes: 'ADMIN' (string) → ahora: enum
      activo: true,
    });

    await usuarioRepository.save(admin);

    console.log('✅ Administrador creado exitosamente!');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('   ⚠️  Cambia la contraseña después del primer inicio de sesión');
  } catch (error) {
    console.error('❌ Error al crear administrador:', error);
  } finally {
    await app.close();
  }
}

if (require.main === module) {
  createAdmin();
}