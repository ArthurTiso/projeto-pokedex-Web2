import PokemonForm from "../components/PokemonForm";
import { pokemonApi } from "../services/api";

export default function CreatePokemon() {
  return (
    <>
      <h1>Cadastrar Pokémon</h1>
      <PokemonForm submitLabel="Cadastrar" onSubmit={pokemonApi.create} />
    </>
  );
}
