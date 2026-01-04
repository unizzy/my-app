// ormconfig.ts - CORRECTED FOR TCP
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './app/entities/User';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',      // ← USE host (not socketPath)
  port: 3306,             // ← USE port 3306
  username: 'root',
  password: '',           // Empty password
  database: 'test2',       // Your database
  entities: [User],
  synchronize: true,      // Auto-create tables (dev only)
  logging: true,
  extra: {
    connectionLimit: 10,
  },
});

export async function initializeDatabase() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    console.log('✅ Database connected via TCP (localhost:3306)');
  }
  return AppDataSource;
}