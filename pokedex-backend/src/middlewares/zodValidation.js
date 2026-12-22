// Valida o corpo da requisição e descarta campos que não estão no schema
function zodValidation(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: result.error.errors });
    }
    req.body = result.data;
    next();
  };
}

module.exports = { zodValidation };
