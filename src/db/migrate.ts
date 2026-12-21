import type { Connection, RowDataPacket } from 'mysql2/promise';
import { readdir } from 'node:fs/promises';

export async function ensureMigrationsTable(connection: Connection): Promise<void> {
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name VARCHAR(255) PRIMARY KEY,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function getAppliedMigrations(connection: Connection): Promise<string[]> {
  const [rows] = await connection.query<RowDataPacket[]>(`
    SELECT name FROM schema_migrations
  `);

  return rows.map((row) => String(row.name));
}

export async function listMigrationFiles(dir: string): Promise<string[]> {
  const names = await readdir(dir);

  return names.filter((name) => name.endsWith('.sql')).sort();
}

export function pickPending(fileNames: string[], appliedNames: string[]): string[] {
  const appliedSet = new Set(appliedNames);

  return fileNames.filter((name) => !appliedSet.has(name));
}
