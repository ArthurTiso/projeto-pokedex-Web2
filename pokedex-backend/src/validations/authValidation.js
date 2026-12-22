const { z } = require("zod");

const signUpSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório"),
  email: z.string().trim().email("Email inválido"),
  password: z.string().min(4, "Senha deve ter pelo menos 4 caracteres"),
});

const loginSchema = z.object({
  email: z.string().trim().min(1, "Email é obrigatório"),
  password: z.string().min(1, "Senha é obrigatória"),
});

module.exports = { signUpSchema, loginSchema };
