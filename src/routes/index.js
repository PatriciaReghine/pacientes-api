const express = require("express");

const router = express.Router();

const pacientes = require("./pacientes");

router.get("/", (req, res) => {

    res.json({
        message: "API funcionando"
    });

});

router.use("/pacientes", pacientes);

module.exports = router;