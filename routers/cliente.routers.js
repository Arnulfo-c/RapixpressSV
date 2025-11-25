const express = require("express");
const router = express.Router();
const clienteCtr1 = require("../controllers/cliente.controller");

router.get("/", clienteCtr1.obtenerClientes);
router.post("/", clienteCtr1.crearCliente);
router.put("/:id", clienteCtr1.actualizarCliente);
router.delete("/:id", clienteCtr1.eliminarCliente);

module.exports = router;