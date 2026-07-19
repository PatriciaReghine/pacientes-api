module.exports = (schema) => {

    return (req, res, next) => {

        try {

            schema.parse(req.body);

            next();

        } catch (error) {

            return res.status(400).json({

                mensagem: "Erro de validação.",

                erros: error.issues.map(issue => ({

                    campo: issue.path[0],

                    mensagem: issue.message

                }))

            });

        }

    };

};