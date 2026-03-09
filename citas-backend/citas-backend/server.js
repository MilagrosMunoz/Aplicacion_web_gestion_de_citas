const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: 'localhost',
  port: 3307,
  user: 'root',
  password: 'mysql',    // ← tu contraseña
  database: 'citas_db',
};

let db;
async function connectDB() {
  db = await mysql.createConnection(dbConfig);
  console.log('✅ Conectado a MySQL');
}

// Obtener todas las citas
app.get('/api/citas', async (req, res) => {
  const [rows] = await db.execute('SELECT * FROM citas ORDER BY fecha, hora');
  res.json(rows);
});

// Crear nueva cita
app.post('/api/citas', async (req, res) => {
  const { nombre, fecha, hora } = req.body;
  if (!nombre || !fecha || !hora)
    return res.status(400).json({ error: 'Todos los campos son requeridos' });

  const [result] = await db.execute(
    'INSERT INTO citas (nombre, fecha, hora) VALUES (?, ?, ?)',
    [nombre, fecha, hora]
  );
  const [rows] = await db.execute('SELECT * FROM citas WHERE id = ?', [result.insertId]);
  res.status(201).json(rows[0]);
});

// Eliminar cita
app.delete('/api/citas/:id', async (req, res) => {
  await db.execute('DELETE FROM citas WHERE id = ?', [req.params.id]);
  res.json({ message: 'Cita eliminada' });
});

connectDB().then(() => {
  app.listen(3001, () => console.log('🚀 Servidor en http://localhost:3001'));
});