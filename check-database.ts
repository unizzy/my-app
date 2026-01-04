import 'reflect-metadata';
import { DataSource } from 'typeorm';

async function test() {
  console.log('🔍 Testing TypeORM TCP connection...\n');
  
  try {
    const dataSource = new DataSource({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'test',
      entities: [],
      synchronize: false,
      logging: true,
    });
    
    await dataSource.initialize();
    console.log('✅ TypeORM connected!');
    
    // Test query
    const result = await dataSource.query('SELECT 1 as test');
    console.log('✅ Query test:', result);
    
    // Show databases
    const databases = await dataSource.query('SHOW DATABASES');
    console.log('\n📊 Databases:');
    databases.forEach((db: any) => console.log(`  - ${db.Database}`));
    
    // Show tables in test
    const tables = await dataSource.query('SHOW TABLES FROM test');
    console.log('\n📋 Tables in "test" database:');
    tables.forEach((table: any) => {
      const tableName = Object.values(table)[0];
      console.log(`  - ${tableName}`);
    });
    
    await dataSource.destroy();
    console.log('\n🎉 TypeORM TCP connection works perfectly!');
    
  } catch (error: any) {
    console.error('\n❌ TypeORM test failed:', error.message);
    
    if (error.message.includes('ColumnTypeUndefinedError')) {
      console.log('\n💡 Fix: Check your tsconfig.json has:');
      console.log('   - "experimentalDecorators": true');
      console.log('   - "emitDecoratorMetadata": true');
      console.log('   - "reflect-metadata" imported first in app');
    }
  }
}

test();