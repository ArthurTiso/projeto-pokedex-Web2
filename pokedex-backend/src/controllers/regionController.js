const prisma = require("../lib/prisma");

const toIds = (ids) => ids.map((id) => ({ id }));

// Cria uma região, já associando os pokémons selecionados
async function createRegion(req, res, next) {
  try {
    const { name, pokemonIds = [] } = req.body;
    const region = await prisma.region.create({
      data: { name, pokemons: { connect: toIds(pokemonIds) } },
      include: { pokemons: { orderBy: { id: "asc" } } },
    });
    res.status(201).json(region);
  } catch (error) {
    next(error);
  }
}

// Lista todas as regiões com seus pokémons
async function getAllRegions(req, res, next) {
  try {
    const regions = await prisma.region.findMany({
      include: { pokemons: { orderBy: { id: "asc" } } },
      orderBy: { id: "asc" },
    });
    res.json(regions);
  } catch (error) {
    next(error);
  }
}

// Busca uma região pelo ID
async function getRegionById(req, res, next) {
  try {
    const region = await prisma.region.findUnique({
      where: { id: Number(req.params.id) },
      include: { pokemons: { orderBy: { id: "asc" } } },
    });
    if (!region) return res.status(404).json({ message: "Região não encontrada." });
    res.json(region);
  } catch (error) {
    next(error);
  }
}

// Atualiza o nome e, se pokemonIds for enviado, os pokémons da região
async function updateRegion(req, res, next) {
  try {
    const { name, pokemonIds } = req.body;
    const region = await prisma.region.update({
      where: { id: Number(req.params.id) },
      data: { name, ...(pokemonIds && { pokemons: { set: toIds(pokemonIds) } }) },
      include: { pokemons: { orderBy: { id: "asc" } } },
    });
    res.json(region);
  } catch (error) {
    next(error);
  }
}

// Deleta uma região (os pokémons dela ficam sem região)
async function deleteRegion(req, res, next) {
  try {
    await prisma.region.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Região deletada com sucesso!" });
  } catch (error) {
    next(error);
  }
}

module.exports = { createRegion, getAllRegions, getRegionById, updateRegion, deleteRegion };
