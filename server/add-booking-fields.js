const pool = require('./db');

async function addBookingFields() {
  try {
    // Check if address column exists
    const [addressColumns] = await pool.query("SHOW COLUMNS FROM bookings LIKE 'address'");
    
    if (addressColumns.length === 0) {
      // Add address column if it doesn't exist
      await pool.query("ALTER TABLE bookings ADD COLUMN address TEXT NOT NULL AFTER guests");
      console.log('Address column added successfully!');
    } else {
      console.log('Address column already exists.');
    }

    // Check if phone column exists
    const [phoneColumns] = await pool.query("SHOW COLUMNS FROM bookings LIKE 'phone'");
    
    if (phoneColumns.length === 0) {
      // Add phone column if it doesn't exist
      await pool.query("ALTER TABLE bookings ADD COLUMN phone VARCHAR(15) NOT NULL AFTER address");
      console.log('Phone column added successfully!');
    } else {
      console.log('Phone column already exists.');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error adding booking fields:', error);
    process.exit(1);
  }
}

addBookingFields(); 