const mysql = require('mysql2');

console.log('🔍 Checking MySQL connection...');

// Create connection
const connection = mysql.createConnection({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  socketPath: '/Applications/MAMP/tmp/mysql/mysql.sock'
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Connection failed:', err.message);
    
    // Try different socket paths
    const sockets = [
      '/tmp/mysql.sock',
      '/var/run/mysqld/mysqld.sock',
      null // Try TCP
    ];
    
    let currentSocketIndex = 0;
    
    const tryNextSocket = () => {
      if (currentSocketIndex >= sockets.length) {
        console.log('\n💡 All connection attempts failed.');
        console.log('   Make sure MySQL/MariaDB is running.');
        return;
      }
      
      const socketPath = sockets[currentSocketIndex];
      console.log(`\nTrying ${socketPath ? 'socket: ' + socketPath : 'TCP connection'}`);
      
      const newConnection = mysql.createConnection({
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: '',
        socketPath: socketPath
      });
      
      newConnection.connect((err2) => {
        if (err2) {
          console.log(`❌ Failed: ${err2.message}`);
          currentSocketIndex++;
          setTimeout(tryNextSocket, 100);
        } else {
          console.log('✅ Connected successfully!');
          testConnection(newConnection);
        }
      });
    };
    
    tryNextSocket();
    
  } else {
    console.log('✅ Connected successfully!');
    testConnection(connection);
  }
});

function testConnection(conn) {
  // Show databases
  conn.query('SHOW DATABASES', (err, results) => {
    if (err) {
      console.error('❌ Error showing databases:', err.message);
      conn.end();
      return;
    }
    
    console.log('\n📊 Databases:');
    results.forEach(row => {
      console.log(`  - ${row.Database}`);
    });
    
    // Check if 'test' database exists
    const testDB = results.find(r => r.Database === 'test');
    if (testDB) {
      console.log('\n✅ Found database: test');
      
      // Show tables in test
      conn.query('SHOW TABLES FROM test', (err, tables) => {
        if (err) {
          console.log('  (No tables or cannot access test database)');
          conn.end();
          return;
        }
        
        console.log('\n📋 Tables in test database:');
        tables.forEach(table => {
          const tableName = Object.values(table)[0];
          console.log(`  - ${tableName}`);
        });
        
        // Show data from users table if exists
        conn.query('SELECT * FROM test.users LIMIT 5', (err, users) => {
          if (err) {
            console.log('  (No users table or empty)');
          } else {
            console.log('\n👤 Users in test.users:');
            users.forEach(user => {
              console.log(`  ID: ${user.id}, Email: "${user.email}", Name: "${user.name}"`);
            });
          }
          
          conn.end();
          console.log('\n✅ Check complete!');
        });
      });
      
    } else {
      console.log('\n❌ Database "test" not found');
      conn.end();
    }
  });
}