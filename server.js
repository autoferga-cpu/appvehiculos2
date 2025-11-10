const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Inicializar base de datos
const db = new sqlite3.Database('vehiculos.db', (err) => {
  if (err) {
    console.error('Error al conectar con la base de datos:', err.message);
  } else {
    console.log('Conectado a la base de datos SQLite');
    // Crear tabla si no existe
    db.run(`CREATE TABLE IF NOT EXISTS vehiculos (
      matricula TEXT PRIMARY KEY,
      marca TEXT NOT NULL,
      modelo TEXT NOT NULL,
      kilometros INTEGER NOT NULL,
      precio_compra REAL NOT NULL,
      gastos REAL NOT NULL,
      precio_venta REAL NOT NULL,
      financiacion TEXT
    )`, (err) => {
      if (err) {
        console.error('Error al crear la tabla:', err.message);
      } else {
        console.log('Tabla de vehículos creada o ya existe');
      }
    });
  }
});

// Ruta principal - servir el frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API: Obtener todos los vehículos
app.get('/api/vehiculos', (req, res) => {
  db.all('SELECT * FROM vehiculos ORDER BY matricula', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API: Obtener vehículo por matrícula
app.get('/api/vehiculos/:matricula', (req, res) => {
  const matricula = req.params.matricula;
  db.get('SELECT * FROM vehiculos WHERE matricula = ?', [matricula], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Vehículo no encontrado' });
      return;
    }
    res.json(row);
  });
});

// API: Crear nuevo vehículo
app.post('/api/vehiculos', (req, res) => {
  const { matricula, marca, modelo, kilometros, precio_compra, gastos, precio_venta, financiacion } = req.body;
  
  if (!matricula || !marca || !modelo || kilometros === undefined || precio_compra === undefined || gastos === undefined || precio_venta === undefined) {
    res.status(400).json({ error: 'Faltan campos obligatorios' });
    return;
  }

  db.run(
    'INSERT INTO vehiculos (matricula, marca, modelo, kilometros, precio_compra, gastos, precio_venta, financiacion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [matricula, marca, modelo, kilometros, precio_compra, gastos, precio_venta, financiacion || ''],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint')) {
          res.status(409).json({ error: 'Ya existe un vehículo con esta matrícula' });
        } else {
          res.status(500).json({ error: err.message });
        }
        return;
      }
      res.status(201).json({ 
        message: 'Vehículo creado exitosamente',
        matricula: matricula 
      });
    }
  );
});

// API: Actualizar vehículo
app.put('/api/vehiculos/:matricula', (req, res) => {
  const matricula = req.params.matricula;
  const { marca, modelo, kilometros, precio_compra, gastos, precio_venta, financiacion } = req.body;
  
  if (!marca || !modelo || kilometros === undefined || precio_compra === undefined || gastos === undefined || precio_venta === undefined) {
    res.status(400).json({ error: 'Faltan campos obligatorios' });
    return;
  }

  db.run(
    'UPDATE vehiculos SET marca = ?, modelo = ?, kilometros = ?, precio_compra = ?, gastos = ?, precio_venta = ?, financiacion = ? WHERE matricula = ?',
    [marca, modelo, kilometros, precio_compra, gastos, precio_venta, financiacion || '', matricula],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Vehículo no encontrado' });
        return;
      }
      res.json({ message: 'Vehículo actualizado exitosamente' });
    }
  );
});

// API: Eliminar vehículo
app.delete('/api/vehiculos/:matricula', (req, res) => {
  const matricula = req.params.matricula;
  db.run('DELETE FROM vehiculos WHERE matricula = ?', [matricula], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Vehículo no encontrado' });
      return;
    }
    res.json({ message: 'Vehículo eliminado exitosamente' });
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// Cerrar base de datos al terminar
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Conexión a la base de datos cerrada');
    process.exit(0);
  });
});

