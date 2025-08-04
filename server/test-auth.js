const pool = require('./db');
const bcrypt = require('bcryptjs');

async function testAuth() {
  try {
    console.log('🔍 Testing database connection...');
    
    // Test database connection
    const [rows] = await pool.query('SELECT 1 as test');
    console.log('✅ Database connection successful');
    
    // Check if users table exists
    const [tables] = await pool.query('SHOW TABLES LIKE "users"');
    if (tables.length === 0) {
      console.log('❌ Users table does not exist!');
      return;
    }
    console.log('✅ Users table exists');
    
    // Check if bookings table exists
    const [bookingTables] = await pool.query('SHOW TABLES LIKE "bookings"');
    if (bookingTables.length === 0) {
      console.log('❌ Bookings table does not exist!');
      return;
    }
    console.log('✅ Bookings table exists');
    
    // Check users in database
    const [users] = await pool.query('SELECT id, name, email, isAdmin, isVerified FROM users LIMIT 5');
    console.log('📊 Users in database:', users.length);
    users.forEach(user => {
      console.log(`  - ${user.name} (${user.email}) - Admin: ${user.isAdmin} - Verified: ${user.isVerified}`);
    });
    
    // Test creating a test user
    console.log('\n🧪 Testing user creation...');
    const testEmail = 'test@example.com';
    const testPassword = 'password123';
    const hashedPassword = await bcrypt.hash(testPassword, 10);
    
    // Check if test user exists
    const [existingUser] = await pool.query('SELECT * FROM users WHERE email = ?', [testEmail]);
    
    if (existingUser.length > 0) {
      console.log('✅ Test user already exists');
      
      // Test password verification
      const user = existingUser[0];
      const passwordMatch = await bcrypt.compare(testPassword, user.password);
      console.log(`🔐 Password verification: ${passwordMatch ? '✅ Success' : '❌ Failed'}`);
      
    } else {
      console.log('📝 Creating test user...');
      await pool.query(
        'INSERT INTO users (name, email, password, isAdmin, isVerified) VALUES (?, ?, ?, ?, ?)',
        ['Test User', testEmail, hashedPassword, 0, 1]
      );
      console.log('✅ Test user created successfully');
    }
    
    console.log('\n🎉 All tests completed!');
    
  } catch (error) {
    console.error('❌ Error during testing:', error.message);
    console.error('Full error:', error);
  } finally {
    process.exit(0);
  }
}

testAuth(); 