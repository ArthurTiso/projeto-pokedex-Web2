import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "./ErrorMessage";
import PokemonPicker from "./PokemonPicker";

// Nome + seleção de pokémons: usado por times e regiões (cadastro e edição)
export default function GroupForm({ initial, nameLabel, max, submitLabel, backTo, onSubmit }) {
  const navigate = useNavigate();
  const [name, setName] = useState(initial?.name ?? "");
  const [pokemonIds, setPokemonIds] = useState(initial?.pokemons.map((p) => p.id) ?? []);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await onSubmit({ name, pokemonIds });
      navigate(backTo);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <label>
        {nameLabel}
        <input value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
      </label>
      <h3>
        Pokémons ({pokemonIds.length}
        {max && `/${max}`})
      </h3>
      <PokemonPicker selectedIds={pokemonIds} onChange={setPokemonIds} max={max} />
      <ErrorMessage>{error}</ErrorMessage>
      <div className="actions">
        <button type="submit" className="primary">{submitLabel}</button>
        <button type="button" onClick={() => navigate(backTo)}>Cancelar</button>
      </div>
    </form>
  );
}
