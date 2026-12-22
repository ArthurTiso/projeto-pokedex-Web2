const { z } = require("zod");

const invalid = (label) => ({ invalid_type_error: `${label}: informe um número` });
const measure = (label) => z.number(invalid(label)).positive(`${label} deve ser maior que zero`);
const stat = (label) =>
  z.number(invalid(label)).int(`${label} deve ser inteiro`).nonnegative(`${label} não pode ser negativo`);

const pokemonSchema = z.object({
  name: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres"),
  number: measure("Número").int("Número deve ser inteiro"),
  type: z.string().trim().min(3, "Tipo deve ter pelo menos 3 caracteres"),
  height: measure("Altura"),
  weight: measure("Peso"),
  hp: stat("HP"),
  attack: stat("Ataque"),
  defense: stat("Defesa"),
  regionId: z.number().int().positive().nullish(), // região é opcional
});

module.exports = { pokemonSchema };
