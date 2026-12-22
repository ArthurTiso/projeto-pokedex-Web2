const { z } = require("zod");

// Validação para atualizar time
const updateTeamSchema = z.object({
  name: z.string().trim().min(1, "O nome do time é obrigatório"),
  pokemonIds: z
    .array(z.number().int().positive())
    .min(1, "Deve haver pelo menos um Pokémon no time")
    .max(6, "O time pode ter no máximo 6 Pokémons"),
});

// Validação para criar time
const createTeamSchema = updateTeamSchema.extend({
  userId: z.number().int().positive("O userId deve ser um número inteiro positivo"),
});

module.exports = { createTeamSchema, updateTeamSchema };
