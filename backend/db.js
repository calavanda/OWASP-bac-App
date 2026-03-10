const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'vulnerable.db'));

// Inicializar la base de datos
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT,
    email TEXT,
    avatar TEXT
  );

  CREATE TABLE IF NOT EXISTS files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    filename TEXT,
    content TEXT,
    is_private BOOLEAN DEFAULT 1,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS security_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    event_type TEXT,
    username TEXT,
    ip_address TEXT,
    details TEXT,
    was_allowed BOOLEAN
  );
`);

// Precargar datos si está vacío
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;

if (userCount === 0) {
  const insertUser = db.prepare('INSERT INTO users (username, password, role, email) VALUES (?, ?, ?, ?)');
  insertUser.run('usuario1', 'contraseña1', 'user', 'user1@example.com');
  insertUser.run('premium1', 'premium123', 'premium', 'premium1@example.com');
  insertUser.run('admin', 'admin123', 'admin', 'admin@example.com');
  insertUser.run('superadmin', 'super123', 'superadmin', 'superadmin@example.com');

  const insertFile = db.prepare('INSERT INTO files (user_id, filename, content) VALUES (?, ?, ?)');
  insertFile.run(1, 'secret_notes.txt', 'Este es un archivo secreto del usuario 1. No deberías verlo.');
  insertFile.run(2, 'premium_plan.doc', 'Lista de beneficios exclusivos para usuarios premium.');
  insertFile.run(3, 'system_config.json', 'Configuraciones críticas del sistema admin.');

  const insertReport = db.prepare('INSERT INTO reports (user_id, title, description) VALUES (?, ?, ?)');
  insertReport.run(1, 'Error en login', 'A veces no me deja entrar.');
  insertReport.run(2, 'Petición de reembolso', 'Quiero mi dinero de vuelta.');
}

module.exports = db;
