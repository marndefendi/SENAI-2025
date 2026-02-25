const express = require("express");
const router = express.Router();

const filmeController = require("../controllers/filmes.controllers");

router.get("/filmes", filmeController.listarfilmes);
router.get("/filmes/:id", filmeController.buscarfilme);
router.post("/filme", filmeController.cadastrarfilme);
router.delete("/filme/:id", filmeController.excluirfilme);
router.put("/filme", filmeController.atualizarfilme);
router.get("/filmes/quantidade/categoria", filmeController.quantidadelccscategoria);
router.get("/filmes/categoria/total", filmeController.faturamentopcategoria);

module.exports = router;