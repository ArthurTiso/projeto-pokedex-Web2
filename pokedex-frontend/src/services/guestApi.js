// API do modo convidado: responde como o back-end, mas só na memória da página.
// Nada é enviado ao servidor nem salvo no navegador.
const demo = {
  regions: ["Kanto", "Johto"],
  // número, nome, tipo, altura, peso, hp, ataque, defesa, região
  pokemons: [
    [1, "Bulbasaur", "Grass/Poison", 0.7, 6.9, 45, 49, 49, 1],
    [4, "Charmander", "Fire", 0.6, 8.5, 39, 52, 43, 1],
    [7, "Squirtle", "Water", 0.5, 9, 44, 48, 65, 1],
    [25, "Pikachu", "Electric", 0.4, 6, 35, 55, 40, 1],
    [133, "Eevee", "Normal", 0.3, 6.5, 55, 55, 50, 1],
    [143, "Snorlax", "Normal", 2.1, 460, 160, 110, 65, 1],
    [152, "Chikorita", "Grass", 0.9, 6.4, 45, 49, 65, 2],
    [155, "Cyndaquil", "Fire", 0.5, 7.9, 39, 52, 43, 2],
    [158, "Totodile", "Water", 0.6, 9.5, 50, 65, 64, 2],
  ],
};

export function createGuestApi() {
  let nextId = 100;
  const db = {
    regions: demo.regions.map((name, i) => ({ id: i + 1, name })),
    pokemons: demo.pokemons.map(
      ([number, name, type, height, weight, hp, attack, defense, regionId], i) => ({
        id: i + 1, number, name, type, height, weight, hp, attack, defense, regionId,
      })
    ),
    teams: [{ id: 1, name: "Time Inicial", pokemonIds: [1, 2, 3, 4] }],
  };

  // Mesmas regras do back-end (validations/ e índice único de número)
  const validate = {
    pokemons(data, id) {
      if (data.name.length < 2) throw new Error("Nome deve ter pelo menos 2 caracteres");
      if (data.type.length < 3) throw new Error("Tipo deve ter pelo menos 3 caracteres");
      if (data.height <= 0) throw new Error("Altura deve ser maior que zero");
      if (data.weight <= 0) throw new Error("Peso deve ser maior que zero");
      if (db.pokemons.some((p) => p.number === data.number && p.id !== id)) {
        throw new Error("Já existe um registro com este valor de: number.");
      }
    },
    regions(data) {
      if (!data.name) throw new Error("Nome da região é obrigatório");
    },
    teams(data) {
      if (!data.name) throw new Error("O nome do time é obrigatório");
      if (data.pokemonIds.length < 1) throw new Error("Deve haver pelo menos um Pokémon no time");
      if (data.pokemonIds.length > 6) throw new Error("O time pode ter no máximo 6 Pokémons");
    },
  };

  // Times e regiões são devolvidos com seus pokémons, como na API
  const present = {
    pokemons: (pokemon) => ({ ...pokemon }),
    regions: (region) => ({
      ...region,
      pokemons: db.pokemons.filter((p) => p.regionId === region.id),
    }),
    teams: ({ pokemonIds, ...team }) => ({
      ...team,
      pokemons: db.pokemons.filter((p) => pokemonIds.includes(p.id)),
    }),
  };

  const clean = (data) => {
    const copy = { ...data, name: data.name.trim() };
    if (copy.type !== undefined) copy.type = copy.type.trim();
    return copy;
  };

  // A região fica no pokémon: escolher os da região atualiza cada um deles
  function save(resource, item, { pokemonIds, ...data }) {
    Object.assign(item, data);
    if (resource === "teams") item.pokemonIds = pokemonIds;
    if (resource === "regions" && pokemonIds) {
      db.pokemons.forEach((p) => {
        if (pokemonIds.includes(p.id)) p.regionId = item.id;
        else if (p.regionId === item.id) p.regionId = null;
      });
    }
  }

  return async function request(path, { method = "GET", body } = {}) {
    const [, resource, idParam] = path.split("?")[0].split("/");
    const items = db[resource];

    if (!idParam) {
      if (method === "GET") return items.map(present[resource]);
      const data = clean(body);
      validate[resource](data);
      const item = { id: nextId++ };
      save(resource, item, data);
      items.push(item);
      return present[resource](item);
    }

    const id = Number(idParam);
    const item = items.find((i) => i.id === id);
    if (!item) throw new Error("Registro não encontrado.");

    if (method === "PUT") {
      const data = clean(body);
      validate[resource](data, id);
      save(resource, item, data);
    }
    if (method === "DELETE") {
      items.splice(items.indexOf(item), 1);
      if (resource === "regions") {
        db.pokemons.forEach((p) => { if (p.regionId === id) p.regionId = null; });
      }
      if (resource === "pokemons") {
        db.teams.forEach((t) => { t.pokemonIds = t.pokemonIds.filter((pid) => pid !== id); });
      }
    }
    return present[resource](item);
  };
}
