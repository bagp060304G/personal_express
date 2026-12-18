const express = require("express");
const router = express.Router();
const personalController = require("../controllers/personal.controller");

router.get("/", personalController.mostrarFormulario);
router.post("/guardar", personalController.guardar);

module.exports = router;