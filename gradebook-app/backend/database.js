const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const db = new Database(path.join(__dirname, 'gradebook.db'));

// Initialize database tables
function initializeDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Students table
  db.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      marks REAL NOT NULL CHECK(marks >= 0 AND marks <= 100),
      grade TEXT NOT NULL,
      user_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Create default user if not exists
  const checkUser = db.prepare('SELECT * FROM users WHERE username = ?').get('demo');
  if (!checkUser) {
    const hashedPassword = bcrypt.hashSync('demo123', 10);
    db.prepare('INSERT INTO users (username, email, password) VALUES (?, ?, ?)').run(
      'demo',
      'demo@gradebook.com',
      hashedPassword
    );
    console.log('✓ Default user created (username: demo, password: demo123)');
  }
}

initializeDatabase();

module.exports = db;
