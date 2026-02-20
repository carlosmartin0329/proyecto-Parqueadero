const { Client } = require('pg');
const bcrypt = require('bcrypt');

(async () => {
    const c = new Client({
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'root',
        database: 'parqueadero_db',
    });
    await c.connect();

    // Check existing registros
    const r1 = await c.query('SELECT * FROM registros');
    console.log('Registros existentes:', r1.rows.length);
    if (r1.rows.length > 0) {
        console.log('Último registro:', r1.rows[r1.rows.length - 1]);
    }

    // Check existing vehiculos
    const r2 = await c.query('SELECT * FROM vehiculos');
    console.log('\nVehículos existentes:', r2.rows.length);
    r2.rows.forEach(v => console.log(' -', v.placa, v.tipo_vehiculo));

    // Check sequences
    const r3 = await c.query("SELECT last_value FROM registros_id_seq");
    console.log('\nÚltimo ID de registros_id_seq:', r3.rows[0].last_value);

    await c.end();
})();
