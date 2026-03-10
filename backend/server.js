const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const db = require('./db');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Configuración de CORS INSEGURA (Vulnerabilidad deliberada)
app.use(cors({
  origin: (origin, callback) => {
    // Permite CUALQUIER origen, lo cual es peligroso
    callback(null, true);
  },
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// Middleware de log de seguridad personalizado
const securityLogger = (req, res, next) => {
  const originalSend = res.send;
  res.send = function (data) {
    const wasAllowed = res.statusCode < 400;
    const logStmt = db.prepare('INSERT INTO security_logs (event_type, username, ip_address, details, was_allowed) VALUES (?, ?, ?, ?, ?)');
    logStmt.run(
      `${req.method} ${req.path}`,
      req.cookies.username || 'anonymous',
      req.ip,
      `Access attempt to ${req.originalUrl}`,
      wasAllowed ? 1 : 0
    );
    return originalSend.apply(res, arguments);
  };
  next();
};

app.use(securityLogger);

// --- ENDPOINTS DE AUTENTICACIÓN (INSEGUROS) ---

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  // Consulta vulnerable a SQL Injection (aunque aquí usamos placeholders por simplicidad de la demo, 
  // el foco es Broken Access Control)
  const user = db.prepare('SELECT * FROM users WHERE username = ? AND password = ?').get(username, password);

  if (user) {
    // Almacenamos el rol en la cookie, lo cual es MUY inseguro y manipulable
    res.cookie('role', user.role, { httpOnly: false }); // httpOnly: false facilita la manipulación vía JS
    res.cookie('user_id', user.id, { httpOnly: false });
    res.cookie('username', user.username, { httpOnly: false });
    
    res.json({ message: 'Login exitoso', user: { id: user.id, username: user.username, role: user.role } });
  } else {
    res.status(401).json({ error: 'Credenciales inválidas' });
  }
});

app.post('/api/logout', (req, res) => {
  res.clearCookie('role');
  res.clearCookie('user_id');
  res.clearCookie('username');
  res.json({ message: 'Logout exitoso' });
});

// --- ESCENARIO A: IDOR (Perfiles) ---
// Vulnerabilidad: No se verifica si el ID solicitado pertenece al usuario autenticado
app.get('/api/user/:id', (req, res) => {
  const { id } = req.params;
  const user = db.prepare('SELECT id, username, email, role, avatar FROM users WHERE id = ?').get(id);
  
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'Usuario no encontrado' });
  }
});

// --- ESCENARIO B: ELEVACIÓN DE PRIVILEGIOS & IDOR (Archivos) ---
app.get('/api/files', (req, res) => {
  // Se asume que el user_id viene de la cookie o parámetro (manipulable)
  const userId = req.query.userId || req.cookies.user_id;
  
  if (!userId) {
    return res.status(401).json({ error: 'No autenticado' });
  }

  const files = db.prepare('SELECT * FROM files WHERE user_id = ?').all(userId);
  res.json(files);
});

// --- ESCENARIO C: MANIPULACIÓN DE PARÁMETROS (Settings) ---
app.post('/api/settings', (req, res) => {
  // Vulnerabilidad: Se puede enviar "role" en el body y el servidor lo acepta sin validar permisos
  const { userId, email, role } = req.body;
  
  if (!userId) return res.status(400).json({ error: 'Missing userId' });

  const stmt = db.prepare('UPDATE users SET email = ?, role = ? WHERE id = ?');
  stmt.run(email, role, userId);
  
  res.json({ message: 'Configuración actualizada (y posiblemente escalada de privilegios)' });
});

// --- ESCENARIO D: CONTROL DE ACCESO DEFICIENTE (Admin Panel) ---
app.get('/api/admin/users', (req, res) => {
  // Vulnerabilidad: Solo se comprueba la cookie "role", que es fácil de falsificar
  const role = req.cookies.role;
  
  if (role !== 'admin' && role !== 'superadmin') {
    return res.status(403).json({ error: 'Acceso denegado. Se requiere rol de Admin.' });
  }

  const users = db.prepare('SELECT * FROM users').all();
  res.json(users);
});

// --- ESCENARIO E: FUERZA BRUTA / SIN RATE LIMIT ---
app.post('/api/admin/config/reset', (req, res) => {
  const { secretKey } = req.body;
  
  // Si no hay rate limit, se puede probar mil veces
  if (secretKey === 'SUPER_SECRET_1234') {
    // Lógica para resetear (simulada)
    res.json({ message: 'Sistema reseteado correctamente' });
  } else {
    res.status(401).json({ error: 'Llave incorrecta' });
  }
});

// Endpoint para logs (para el Dashboard del Instructor)
app.get('/api/security-logs', (req, res) => {
  const logs = db.prepare('SELECT * FROM security_logs ORDER BY timestamp DESC LIMIT 50').all();
  res.json(logs);
});

// Reset Database functionality
app.post('/api/system/reset', (req, res) => {
    // Simplemente borramos y recreamos para la demo
    db.exec(`DELETE FROM users; DELETE FROM files; DELETE FROM reports; DELETE FROM security_logs;`);
    // Re-ejecutar seeds (sería mejor tener una función separada en db.js)
    res.json({message: "Reset completado (Reinicie el servidor para mayor efecto en esta demo)"});
});

app.listen(PORT, () => {
  console.log(`Servidor vulnerable corriendo en http://localhost:${PORT}`);
});
