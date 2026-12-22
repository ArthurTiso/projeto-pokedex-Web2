import { useEffect, useState } from "react";
import { pokemonApi } from "../services/api";
import ErrorMessage from "./ErrorMessage";

// Lista de checkboxes para escolher pokémons; `max` limita a seleção
export default function PokemonPicker({ selectedIds, onChange, max = Infinity }) {
  const [pokemons, setPokemons] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    pokemonApi.list().then(setPokemons).catch((err) => setError(err.message));
  }, []);

  const toggle = (id) =>
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((selected) => selected !== id)
        : [...selectedIds, id]
    );

  return (
    <>
      <ErrorMessage>{error}</ErrorMessage>
      <ul className="picker">
        {pokemons.map((poke) => {
          const checked = selectedIds.includes(poke.id);
          return (
            <li key={poke.id}>
              <label className={checked ? "selected" : ""}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(poke.id)}
                  disabled={!checked && selectedIds.length >= max}
                />
                {poke.name} <small>#{poke.number}</small>
              </label>
            </li>
          );
        })}
      </ul>
    </>
  );
}
