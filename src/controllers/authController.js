// Controlador de autenticación para el proyecto Eventpass
// Maneja el registro e inicio de sesión de usuarios

// Lista temporal de usuarios registrados (simula una base de datos)
const usuarios = [];

// este es el controlador para el registro de usuario
function register(req, res) {
  const { username, password } = req.body;

  // con esto se verifica si el usuario ya existe
  const existe = usuarios.find(u => u.username === username);
  if (existe) {
    return res.status(400).json({
      message: "El usuario ya está registrado",
      status: "ERROR"
    });
  }

  // Este es para registrar un nuevo usuario
  usuarios.push({ username, password });
  return res.json({
    message: "Registro exitoso",
    status: "OK"
  });
}

// Controlador para el inicio de sesión
function login(req, res) {
  const { username, password } = req.body;

  // Buscar el usuario en la lista
  const usuario = usuarios.find(
    u => u.username === username && u.password === password
  );

  // Validar credenciales
  if (usuario) {
    return res.json({
      message: "Autenticación satisfactoria",
      status: "OK"
    });
  } else {
    return res.status(401).json({
      message: "Error en la autenticación",
      status: "ERROR"
    });
  }
}

// Exportar los controladores
module.exports = { register, login };