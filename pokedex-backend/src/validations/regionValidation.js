const { z } = require("zod");

const regionSchema = z.object({
  name: z.string().trim().min(1, "Nome da região é obrigatório"),
  pokemonIds: z.array(z.number().int().positive()).optional(),
});

module.exports = { regionSchema };
