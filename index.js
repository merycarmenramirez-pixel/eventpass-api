// Archivo principal del servidor Eventpass
const express = require('express');
const app = express();

// Permite recibir datos en formato JSON
app.use(express.json());

// Importar rutas
const authRoutes = require('./src/routes/authRoutes');
const eventRoutes = require('./src/routes/eventRoutes');
const ticketRoutes = require('./src/routes/ticketRoutes');

// Usar rutas
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor Eventpass API corriendo en http://localhost:3000');
});