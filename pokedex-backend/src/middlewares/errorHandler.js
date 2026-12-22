// Erros conhecidos do Prisma: https://www.prisma.io/docs/orm/reference/error-reference
const prismaErrors = {
  P2002: (err) => [409, `Já existe um registro com este valor de: ${[].concat(err.meta?.target).join(", ")}.`],
  P2003: () => [400, "Registro relacionado não existe."],
  P2025: () => [404, "Registro não encontrado."],
};

// Tratamento de erros
function errorHandler(err, req, res, next) {
  const known = prismaErrors[err.code];
  if (known) {
    const [status, message] = known(err);
    return res.status(status).json({ message });
  }

  // JSON malformado no corpo da requisição
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "JSON inválido." });
  }

  console.error(err.stack);
  res.status(500).json({ message: "Erro interno no servidor!" });
}

module.exports = { errorHandler };
