require("dotenv").config();
const cors = require("cors");
const express = require("express");
const router = require("./routers/router");
const { logger } = require("./middlewares/logger");
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // libera o acesso do front-end
app.use(logger);
app.use(express.json()); // leitura de JSON

app.use("/api", router); // mesmo prefixo público usado no vercel.json

app.use(errorHandler); // deve ser o último middleware

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}/api`);
});
