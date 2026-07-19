const express = require("express");

const router = express.Router();

const pacienteController = require("../controllers/pacienteController");


router.get("/", pacienteController.listar);
router.get("/:id", pacienteController.buscarPorId);

const validate = require("../middlewares/validate");
const pacienteSchema = require("../validators/pacienteValidator");

router.post(
    "/",
    validate(pacienteSchema),
    pacienteController.criar
);router.put("/:id", pacienteController.atualizar);

router.patch("/:id/inativar", pacienteController.inativar);

module.exports = router;