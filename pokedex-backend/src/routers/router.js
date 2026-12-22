const express = require("express");
const router = express.Router();
const authRouter = require("./authRouter");
const pokemonRouter = require("./pokemonRouter");
const teamRouter = require("./teamRouter");
const regionRouter = require("./regionRouter");
const { validateId } = require("../middlewares/validateId");

// Rota de teste
router.get("/", (req, res) => {
  res.json({ message: "API da Pokédex no ar!" });
});

// Todas as rotas com :id exigem um número inteiro positivo
for (const resource of [pokemonRouter, teamRouter, regionRouter]) {
  resource.param("id", validateId);
}

router.use("/auth", authRouter); // Autenticação
router.use("/pokemons", pokemonRouter); // Pokémons
router.use("/teams", teamRouter); // Times
router.use("/regions", regionRouter); // Regiões

module.exports = router;
