import pg from 'pg';

const {Pool} = pg;

const pool = new Pool ({
    user:'aymaneelarache',
    host:'localhost',
    database:'baby_health_db',
    password:'',
    port:5432
});

export default pool;