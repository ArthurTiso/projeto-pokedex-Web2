// Recusa IDs que não sejam inteiros positivos (ex.: /pokemons/abc)
function validateId(req, res, next, id) {
  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ message: "ID inválido." });
  }
  next();
}

module.exports = { validateId };
