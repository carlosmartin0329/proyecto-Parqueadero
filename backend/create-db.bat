@echo off
set PGPASSWORD=root
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE parqueadero_db;"
echo.
echo Si aparece "CREATE DATABASE" arriba, la base de datos fue creada exitosamente.
echo Si dice "already exists", ya existia y puedes continuar.
pause
