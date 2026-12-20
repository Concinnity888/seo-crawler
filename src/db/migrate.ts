import type { Connection } from 'mysql2/promise';

export async function ensureMigrationsTable(connection: Connection): Promise<void> {
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name VARCHAR(255) PRIMARY KEY,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
}
