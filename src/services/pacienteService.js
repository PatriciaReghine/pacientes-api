const prisma = require("../config/prisma");

async function criar(dados) {

    const pacienteExistente = await prisma.paciente.findUnique({
        where: {
            cpf: dados.cpf
        }
    });

    const AppError = require("../errors/AppError");

    if (pacienteExistente) {

    throw new AppError("CPF já cadastrado.", 400);

}

    const paciente = await prisma.paciente.create({
        data: {
            nome: dados.nome,
            cpf: dados.cpf,
            email: dados.email,
            telefone: dados.telefone
        }
    });

    return paciente;
}

async function listar(page = 1, limit = 10, nome = "") {

    const skip = (page - 1) * limit;

    const where = {

        ativo: true,

        nome: {

            contains: nome,

            mode: "insensitive"

        }

    };

    const total = await prisma.paciente.count({
        where
    });

    const pacientes = await prisma.paciente.findMany({

        where,

        skip,

        take: limit,

        orderBy: {

            nome: "asc"

        }

    });

    return {

        data: pacientes,

        pagination: {

            total,

            page,

            limit,

            totalPages: Math.ceil(total / limit)

        }

    };

}

async function buscarPorId(id) {

    const paciente = await prisma.paciente.findUnique({
        where: {
            id: Number(id)
        }
    });

if (!paciente) {

    throw new AppError("Paciente não encontrado.", 404);

}

    return paciente;
}

async function atualizar(id, dados) {

    const paciente = await prisma.paciente.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!paciente) {
        throw new AppError("Paciente não encontrado.", 400);
    }

    const cpfExistente = await prisma.paciente.findUnique({
        where: {
            cpf: dados.cpf
        }
    });

if (cpfExistente &&
    cpfExistente.id !== Number(id)) {

    throw new AppError("CPF já cadastrado.",400);

}

    return await prisma.paciente.update({
        where: {
            id: Number(id)
        },
        data: {
            nome: dados.nome,
            cpf: dados.cpf,
            email: dados.email,
            telefone: dados.telefone
        }
    });

}

async function inativar(id) {

    const paciente = await prisma.paciente.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!paciente) {
        throw new AppError("Paciente não encontrado.", 404);
    }

    const pacienteInativado = await prisma.paciente.update({
        where: {
            id: Number(id)
        },
        data: {
            ativo: false
        }
    });

    return pacienteInativado;

}

module.exports = {
    criar,
    listar,
    buscarPorId,
    atualizar,
    inativar
};
