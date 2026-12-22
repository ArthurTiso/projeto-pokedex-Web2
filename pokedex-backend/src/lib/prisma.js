const { PrismaClient } = require("@prisma/client");

// Instância única do Prisma, compartilhada por todos os controllers
const prisma = new PrismaClient();

module.exports = prisma;
