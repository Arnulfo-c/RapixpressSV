const express = require('express');
const router = express.Router();
const envioCtr1 = require('../controllers/envio.controller');

// Rutas de envíos
router.get("/", envioCtr1.obtenerEnvios);
router.post("/", envioCtr1.crearEnvios);
router.put("/:id", envioCtr1.actualizarEnvios);
router.delete("/:id", envioCtr1.eliminarEnvios);
router.get("/:id", envioCtr1.obtenerEnvios);

module.exports = router;