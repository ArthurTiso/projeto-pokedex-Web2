import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import TypeBadges from "../components/TypeBadges";
import { useAuth } from "../contexts/AuthContext";
import { pokemonApi } from "../services/api";

export default function Collection() {
  const { user } = useAuth();
  const storageKey = `collection:${user.id}`;
  const [pokemons, setPokemons] = useState([]);
  // A coleção é salva no navegador, separada por usuário; a do convidado, só na memória
  const [collection, setCollection] = useState(
    () => (user.guest ? user.collection : JSON.parse(localStorage.getItem(storageKey)) || {})
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    pokemonApi
      .list()
      .then(setPokemons)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (user.guest) user.collection = collection;
    else localStorage.setItem(storageKey, JSON.stringify(collection));
  }, [user, storageKey, collection]);

  const toggleOwned = (id) => setCollection((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleDelete = async (id) => {
    if (!window.confirm("Deseja realmente deletar este Pokémon?")) return;
    try {
      await pokemonApi.remove(id);
      setPokemons((prev) => prev.filter((poke) => poke.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Carregando pokémons...</p>;

  const ownedCount = pokemons.filter((poke) => collection[poke.id]).length;

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Sua Coleção</h1>
          <p>
            Bem-vindo, {user.name || user.email}! Você tem {ownedCount} de {pokemons.length} pokémons.
          </p>
        </div>
        <Link className="button primary" to="/create">Cadastrar Novo Pokémon</Link>
      </header>
      <ErrorMessage>{error}</ErrorMessage>

      <ul className="grid">
        {pokemons.map((poke) => {
          const owned = collection[poke.id];
          return (
            <li key={poke.id} className={`card ${owned ? "owned" : ""}`}>
              <small>#{String(poke.number).padStart(3, "0")}</small>
              <h2>{poke.name}</h2>
              <TypeBadges type={poke.type} />
              {owned && (
                <dl className="stats">
                  <div><dt>HP</dt><dd>{poke.hp}</dd></div>
                  <div><dt>ATK</dt><dd>{poke.attack}</dd></div>
                  <div><dt>DEF</dt><dd>{poke.defense}</dd></div>
                </dl>
              )}
              <button className="block" onClick={() => toggleOwned(poke.id)}>
                {owned ? "Remover da coleção" : "Adicionar à coleção"}
              </button>
              <div className="actions">
                <Link className="button" to={`/edit/${poke.id}`}>Editar</Link>
                <button className="danger" onClick={() => handleDelete(poke.id)}>Deletar</button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
