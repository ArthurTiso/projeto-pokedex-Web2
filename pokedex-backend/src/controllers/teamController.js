const prisma = require("../lib/prisma");

const toIds = (ids) => ids.map((id) => ({ id }));

// Dados do time retornados pela API. Nunca inclui a senha do usuário.
const teamInclude = {
  user: { select: { id: true, name: true } },
  pokemons: { orderBy: { id: "asc" } },
};

// Cria um novo time com os pokémons relacionados
async function createTeam(req, res, next) {
  try {
    const { name, userId, pokemonIds } = req.body;
    const team = await prisma.team.create({
      data: { name, userId, pokemons: { connect: toIds(pokemonIds) } },
      include: teamInclude,
    });
    res.status(201).json(team);
  } catch (error) {
    next(error);
  }
}

// Lista os times; com ?userId=1, apenas os daquele usuário
async function getAllTeams(req, res, next) {
  try {
    const { userId } = req.query;
    const teams = await prisma.team.findMany({
      where: userId ? { userId: Number(userId) } : undefined,
      include: teamInclude,
      orderBy: { id: "asc" },
    });
    res.json(teams);
  } catch (error) {
    next(error);
  }
}

// Busca um time específico pelo ID
async function getTeamById(req, res, next) {
  try {
    const team = await prisma.team.findUnique({
      where: { id: Number(req.params.id) },
      include: teamInclude,
    });
    if (!team) return res.status(404).json({ message: "Time não encontrado." });
    res.json(team);
  } catch (error) {
    next(error);
  }
}

// Atualiza um time existente
async function updateTeam(req, res, next) {
  try {
    const { name, pokemonIds } = req.body;
    const team = await prisma.team.update({
      where: { id: Number(req.params.id) },
      data: { name, pokemons: { set: toIds(pokemonIds) } },
      include: teamInclude,
    });
    res.json(team);
  } catch (error) {
    next(error);
  }
}

// Deleta um time
async function deleteTeam(req, res, next) {
  try {
    await prisma.team.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Time deletado com sucesso!" });
  } catch (error) {
    next(error);
  }
}

module.exports = { createTeam, getAllTeams, getTeamById, updateTeam, deleteTeam };
