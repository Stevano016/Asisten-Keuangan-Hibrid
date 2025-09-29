const db = require('./config/db');
const User = require('./api/models/User');

async function testDatabase() {
  try {
    // Connect to database
    await db.authenticate();
    console.log('Connected to MySQL database');
    
    // Fetch all users
    const users = await User.findAll();
    console.log('Users in database:');
    console.log(users.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    })));
    
    console.log(`\nTotal users: ${users.length}`);
    
    // Close connection
    await db.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testDatabase();