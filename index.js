// Servidor principal del proyecto Eventpass API
// Punto de entrada de la aplicación

const express = require('express');
const app = express();

// Middleware para leer JSON en las peticiones
app.use(express.json());

// Importar las rutas de autenticación
const authRoutes = require('./src/routes/authRoutes');

// Definir el prefijo de las rutas
app.use('/api', authRoutes);

// Ruta principal de bienvenida
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API de Eventpass' });
});

// Iniciar el servidor en el puerto 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor Eventpass API corriendo en http://localhost:${PORT}`);
});