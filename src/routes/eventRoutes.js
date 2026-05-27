// Rutas de eventos para el proyecto Eventpass
const express = require('express');
const router = express.Router();

// Lista de eventos de ejemplo
const eventos = [
  { id: 1, name: "Concierto Rock", date: "2026-06-10", place: "Teatro Principal" },
  { id: 2, name: "Festival Jazz", date: "2026-07-15", place: "Parque Central" }
];

// Ruta para listar todos los eventos
// Método: GET | Endpoint: /api/events
router.get('/', (req, res) => {
  res.json(eventos);
});

// Ruta para ver detalle de un evento
// Método: GET | Endpoint: /api/events/:id
router.get('/:id', (req, res) => {
  const evento = eventos.find(e => e.id === parseInt(req.params.id));
  if (evento) {
    res.json(evento);
  } else {
    res.status(404).json({ message: "Evento no encontrado", status: "ERROR" });
  }
});

module.exports = router;