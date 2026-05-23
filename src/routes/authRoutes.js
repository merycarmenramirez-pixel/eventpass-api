// Rutas de autenticación para el proyecto Eventpass
const express = require('express');
const router = express.Router();

// Importar los controladores de autenticación
const { register, login } = require('../controllers/authController');

// Ruta del registro de usuario
// Método: POST | Endpoint: /api/register
router.post('/register', register);

// Ruta del inicio de sesión
// Método: POST | Endpoint: /api/login
router.post('/login', login);

// Con esto se expeorta las rutas
module.exports = router;