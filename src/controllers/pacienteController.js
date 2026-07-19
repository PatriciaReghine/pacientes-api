const pacienteService = require("../services/pacienteService");

async function criar(req, res) {

    try {

        const paciente = await pacienteService.criar(req.body);

        return res.status(201).json(paciente);

    } catch (error) {

        next(error);
    }

}

async function listar(req, res, next) {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const nome = req.query.nome || "";


        const pacientes = await pacienteService.listar(page, limit, nome);

        return res.status(200).json(pacientes);

    } catch (error) {

        next(error);

    }

}

async function buscarPorId(req, res) {

    try {

        const paciente = await pacienteService.buscarPorId(req.params.id);

        return res.status(200).json(paciente);

    } catch (error) {

        next(error);

    }


}

async function atualizar(req, res) {

    try {

        const paciente = await pacienteService.atualizar(
            req.params.id,
            req.body
        );

        return res.status(200).json(paciente);

    } catch (error) {

        next(error);

    }

}

async function inativar(req, res) {

    try {

        const paciente = await pacienteService.inativar(req.params.id);

        return res.status(200).json({
            mensagem: "Paciente inativado com sucesso.",
            paciente
        });

    } catch (error) {

        return res.status(404).json({
            erro: error.message
        });

    }

}

module.exports = {
    criar, 
    listar,
    buscarPorId,
    atualizar,
    inativar
};