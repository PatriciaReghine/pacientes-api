module.exports = (error, req, res, next) => {

    const status = error.statusCode || 500;

    return res.status(status).json({

        sucesso: false,

        mensagem: error.message || "Erro interno do servidor."

    });

};