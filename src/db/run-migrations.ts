import mysql from 'mysql2/promise';
import { runMigrations } from './migrate.js';

const connection = await mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.MYSQL_USER,
  database: process.env.MYSQL_DATABASE,
  password: process.env.MYSQL_PASSWORD,
  allowPublicKeyRetrieval: true,
});

try {
  await runMigrations(connection, 'migrations');
} finally {
  await connection.end();
}
