import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import PokemonForm from "../components/PokemonForm";
import { pokemonApi } from "../services/api";

export default function EditPokemon() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    pokemonApi.get(id).then(setPokemon).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <ErrorMessage>{error}</ErrorMessage>;
  if (!pokemon) return <p>Carregando...</p>;

  return (
    <>
      <h1>Editar Pokémon</h1>
      <PokemonForm
        initial={pokemon}
        submitLabel="Salvar Alterações"
        onSubmit={(data) => pokemonApi.update(id, data)}
      />
    </>
  );
}
