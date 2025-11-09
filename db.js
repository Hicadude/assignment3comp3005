const { Pool } = require('pg');
//This section of code serves to connect me to the postgresql database i made in pgadmin
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Assignment3',
  password: 'pass',  
  port: 5432
});
module.exports = pool;
