const mysql = require('mysql2');

console.log('🚀 Testing MySQL/MariaDB Connection...');
console.log('======================================\n');

// Test configurations to try
const testConfigs = [
  {
    name: 'TCP Connection (localhost:3306)',
    config: {
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: '',
      database: 'test',
      connectTimeout: 3000
    }
  },
  {
    name: 'Socket Connection (/tmp/mysql.sock)',
    config: {
      socketPath: '/tmp/mysql.sock',
      user: 'root',
      password: '',
      database: 'test',
      connectTimeout: 3000
    }
  },
  {
    name: 'MAMP Socket Connection',
    config: {
      socketPath: '/Applications/MAMP/tmp/mysql/mysql.sock',
      user: 'root',
      password: 'root',
      database: 'test',
      connectTimeout: 3000
    }
  },
  {
    name: 'No Database (just connection)',
    config: {
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: '',
      connectTimeout: 3000
    }
  }
];

function testConnection(config, name) {
  return new Promise((resolve) => {
    console.log(`\n🔍 Testing: ${name}`);
    console.log(`   Config: ${JSON.stringify(config, null, 2)}`);
    
    const connection = mysql.createConnection(config);
    
    // Set timeout for hanging connections
    const timeout = setTimeout(() => {
      console.log(`   ⏰ Timeout: Connection hanging (no response after 3 seconds)`);
      connection.destroy();
      resolve({ success: false, error: 'Timeout', name });
    }, 3000);
    
    connection.connect((err) => {
      clearTimeout(timeout);
      
      if (err) {
        console.log(`   ❌ Failed: ${err.code} - ${err.message}`);
        connection.end();
        resolve({ success: false, error: err.message, code: err.code, name });
        return;
      }
      
      console.log(`   ✅ Connected successfully!`);
      
      // Test a simple query
      connection.query('SELECT 1 + 1 as result', (queryErr, results) => {
        if (queryErr) {
          console.log(`   ❌ Query failed: ${queryErr.message}`);
        } else {
          console.log(`   ✅ Query successful:`, results[0]);
        }
        
        // Show databases if connection succeeded
        if (!config.database) {
          connection.query('SHOW DATABASES', (dbErr, databases) => {
            if (dbErr) {
              console.log(`   ❌ Cannot show databases: ${dbErr.message}`);
            } else {
              console.log(`   📊 Available databases:`);
              databases.forEach(db => {
                console.log(`      - ${db.Database}`);
              });
            }
            connection.end();
            resolve({ success: true, name });
          });
        } else {
          connection.end();
          resolve({ success: true, name });
        }
      });
    });
  });
}

async function runAllTests() {
  console.log('Starting all connection tests...\n');
  
  const results = [];
  for (const test of testConfigs) {
    const result = await testConnection(test.config, test.name);
    results.push(result);
  }
  
  console.log('\n======================================');
  console.log('🎯 TEST RESULTS SUMMARY:');
  console.log('======================================');
  
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  if (successful.length > 0) {
    console.log(`✅ Successful connections (${successful.length}):`);
    successful.forEach(r => console.log(`   - ${r.name}`));
  }
  
  if (failed.length > 0) {
    console.log(`\n❌ Failed connections (${failed.length}):`);
    failed.forEach(r => console.log(`   - ${r.name}: ${r.error}`));
  }
  
  if (successful.length === 0) {
    console.log('\n💡 TROUBLESHOOTING TIPS:');
    console.log('   1. Make sure MySQL/MariaDB is running');
    console.log('   2. Check with: ps aux | grep mysql');
    console.log('   3. Try starting MySQL: brew services start mysql');
    console.log('   4. For MAMP: Open MAMP app and start servers');
    console.log('   5. Check if port 3306 is in use: lsof -i :3306');
  }
}

// Run the tests
runAllTests();