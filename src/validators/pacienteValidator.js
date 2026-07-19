const { z } = require("zod");

const pacienteSchema = z.object({

    nome: z
        .string({
            required_error: "O nome é obrigatório."
        })
        .trim()
        .min(3, "O nome deve possuir no mínimo 3 caracteres.")
        .max(100, "O nome deve possuir no máximo 100 caracteres."),

    cpf: z
        .string({
            required_error: "O CPF é obrigatório."
        })
        .regex(/^\d{11}$/, "CPF deve conter exatamente 11 números."),

    email: z
        .string({
            required_error: "O e-mail é obrigatório."
        })
        .email("Informe um e-mail válido."),

    telefone: z
        .string()
        .regex(/^\d{10,11}$/, "Telefone inválido.")
        .optional()

});

module.exports = pacienteSchema;