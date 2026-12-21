import mysql from 'mysql2';

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'jump23aa',
  database: 'OTF'
});

export default db;