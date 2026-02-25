const express = require("express");
const router = express.Router();

const clientescontrollers = require("../controllers/cliente.controllers");

router.get("/clientes", clientescontrollers.listarclientes);
router.get("/cliente/:id", clientescontrollers.buscarcliente);
router.post("/cliente", clientescontrollers.cadastrarcliente);
router.delete("/cliente/:id", clientescontrollers.excluircliente);
router.put("/cliente", clientescontrollers.atualizarcliente);
router.get("/clientes/total/gasto",clientescontrollers.totalGastoPorCliente);

module.exports = router;
