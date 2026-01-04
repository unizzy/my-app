import { initializeDatabase } from "@/ormconfig";

let connection: any = null;

export async function getDatabaseConnection() {
  if (!connection) {
    try {
      connection = await initializeDatabase();
      console.log('✅ Database connection established (TCP: localhost:3306)');
    } catch (error: any) {
      console.error('❌ Failed to connect to database:', error.message);
      
      // Helpful error messages
      if (error.message.includes('socket')) {
        throw new Error('Database connection failed. Make sure TypeORM is configured for TCP (host/port) not socket.');
      } else if (error.message.includes('ER_ACCESS_DENIED_ERROR')) {
        throw new Error('Database access denied. Check username/password.');
      } else if (error.message.includes('ER_BAD_DB_ERROR')) {
        throw new Error('Database "test" not found. Create it first or use a different database name.');
      }
      
      throw error;
    }
  }
  return connection;
}

// Optional: Cleanup function
export async function closeDatabaseConnection() {
  if (connection && connection.isInitialized) {
    await connection.destroy();
    connection = null;
    console.log('🔌 Database connection closed');
  }
}