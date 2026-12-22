// Popula o banco com dados de demonstração. Pode ser executado mais de uma vez.
const bcrypt = require("bcryptjs");
const prisma = require("../src/lib/prisma");

const regions = {
  Kanto: [
    { number: 1, name: "Bulbasaur", type: "Grass/Poison", height: 0.7, weight: 6.9, hp: 45, attack: 49, defense: 49 },
    { number: 4, name: "Charmander", type: "Fire", height: 0.6, weight: 8.5, hp: 39, attack: 52, defense: 43 },
    { number: 7, name: "Squirtle", type: "Water", height: 0.5, weight: 9, hp: 44, attack: 48, defense: 65 },
    { number: 25, name: "Pikachu", type: "Electric", height: 0.4, weight: 6, hp: 35, attack: 55, defense: 40 },
    { number: 133, name: "Eevee", type: "Normal", height: 0.3, weight: 6.5, hp: 55, attack: 55, defense: 50 },
    { number: 143, name: "Snorlax", type: "Normal", height: 2.1, weight: 460, hp: 160, attack: 110, defense: 65 },
  ],
  Johto: [
    { number: 152, name: "Chikorita", type: "Grass", height: 0.9, weight: 6.4, hp: 45, attack: 49, defense: 65 },
    { number: 155, name: "Cyndaquil", type: "Fire", height: 0.5, weight: 7.9, hp: 39, attack: 52, defense: 43 },
    { number: 158, name: "Totodile", type: "Water", height: 0.6, weight: 9.5, hp: 50, attack: 65, defense: 64 },
  ],
};

async function main() {
  for (const [name, pokemons] of Object.entries(regions)) {
    const region =
      (await prisma.region.findFirst({ where: { name } })) ||
      (await prisma.region.create({ data: { name } }));

    for (const pokemon of pokemons) {
      await prisma.pokemon.upsert({
        where: { number: pokemon.number },
        update: {},
        create: { ...pokemon, regionId: region.id },
      });
    }
  }

  const user = await prisma.user.upsert({
    where: { email: "ash@pokedex.com" },
    update: {},
    create: {
      name: "Ash",
      email: "ash@pokedex.com",
      password: await bcrypt.hash("pikachu", 10),
    },
  });

  const hasTeam = await prisma.team.findFirst({ where: { userId: user.id } });
  if (!hasTeam) {
    await prisma.team.create({
      data: {
        name: "Time Inicial",
        userId: user.id,
        pokemons: { connect: [1, 4, 7, 25].map((number) => ({ number })) },
      },
    });
  }

  console.log("Banco populado! Login de demonstração: ash@pokedex.com / pikachu");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
