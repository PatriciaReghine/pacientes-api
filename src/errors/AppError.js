const validate = require("../middlewares/validate");
const pacienteSchema = require("../validators/pacienteValidator");

router.post(
    "/",
    validate(pacienteSchema),
    pacienteController.criar
);