@echo off
echo ============================================
echo   Creando usuario administrador...
echo ============================================
echo.

node -e "const bcrypt=require('bcrypt');const {Client}=require('pg');(async()=>{const c=new Client({host:'localhost',port:5432,user:'postgres',password:'root',database:'parqueadero_db'});await c.connect();const h=await bcrypt.hash('admin123',10);await c.query(\"INSERT INTO usuarios (username,password,nombre,email,rol,activo) VALUES ('admin',$1,'Administrador del Sistema','admin@local.test','ADMIN',true) ON CONFLICT (username) DO UPDATE SET password=$1,email='admin@local.test',rol='ADMIN',activo=true\",[h]);console.log('Usuario admin creado/actualizado exitosamente');await c.end()})().catch(e=>{console.error('Error:',e.message);process.exit(1)});"

echo.
echo ============================================
echo   Listo!
echo   Username: admin
echo   Email:    admin@local.test
echo   Password: admin123
echo ============================================
pause
