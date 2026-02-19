import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Importar todos los módulos
import { AuthModule } from './modules/auth/auth.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { VehiculosModule } from './modules/vehiculos/vehiculos.module';
import { ClientesModule } from './modules/clientes/clientes.module';
import { ParqueaderoModule } from './modules/parqueadero/parqueadero.module';
import { CajaModule } from './modules/caja/caja.module';
import { ReportesModule } from './modules/reportes/reportes.module';
import { ConfiguracionModule } from './modules/configuracion/configuracion.module';

@Module({
  imports: [
    // ============================================
    // CONFIGURACIÓN DE VARIABLES DE ENTORNO
    // ============================================
    ConfigModule.forRoot({
      isGlobal: true, // Variables disponibles en toda la app
      envFilePath: '.env',
    }),

    // ============================================
    // CONFIGURACIÓN DE BASE DE DATOS
    // ============================================
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        
        // Auto-carga de entidades
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        
        // Solo en desarrollo - sincroniza automáticamente
        // En producción usar migraciones
        synchronize: configService.get('NODE_ENV') === 'development',
        
        // Logging de queries SQL
        logging: configService.get('NODE_ENV') === 'development',
        
        // Zona horaria
        timezone: 'America/Bogota',
      }),
    }),

    // ============================================
    // MÓDULOS DE LA APLICACIÓN
    // ============================================
    AuthModule,
    UsuariosModule,
    VehiculosModule,
    ClientesModule,
    ParqueaderoModule,
    CajaModule,
    ReportesModule,
    ConfiguracionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})

@Module({
  imports: [
    // ... otros módulos
    UsuariosModule,
    ConfiguracionModule,
  ],
})

export class AppModule {}