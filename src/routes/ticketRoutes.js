// Rutas de boletas para el proyecto Eventpass
const express = require('express');
const router = express.Router();

// Ruta para crear compra de boleta
// Método: POST | Endpoint: /api/tickets
router.post('/', (req, res) => {
  const { eventId, userId, quantity } = req.body;
  res.json({ message: "Compra registrada", status: "OK" });
});

module.exports = router;