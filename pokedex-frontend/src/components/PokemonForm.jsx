import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { regionApi } from "../services/api";
import ErrorMessage from "./ErrorMessage";

const fields = [
  { name: "name", label: "Nome" },
  { name: "type", label: "Tipo", placeholder: "Ex.: Grass/Poison" },
  { name: "number", label: "Número", numeric: true, min: 1 },
  { name: "height", label: "Altura (m)", numeric: true, step: "any" },
  { name: "weight", label: "Peso (kg)", numeric: true, step: "any" },
  { name: "hp", label: "HP", numeric: true },
  { name: "attack", label: "Ataque", numeric: true },
  { name: "defense", label: "Defesa", numeric: true },
];

const emptyPokemon = Object.fromEntries(fields.map(({ name }) => [name, ""]));

// Formulário usado tanto no cadastro quanto na edição
export default function PokemonForm({ initial = emptyPokemon, submitLabel, onSubmit }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...initial, regionId: initial.regionId ?? "" });
  const [regions, setRegions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    regionApi.list().then(setRegions).catch((err) => setError(err.message));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const data = { regionId: form.regionId ? Number(form.regionId) : null };
    fields.forEach(({ name, numeric }) => {
      data[name] = numeric ? Number(form[name]) : form[name];
    });

    try {
      await onSubmit(data);
      navigate("/collection");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="form-grid">
        {fields.map(({ name, label, numeric, placeholder, min = 0, step }) => (
          <label key={name}>
            {label}
            <input
              name={name}
              type={numeric ? "number" : "text"}
              min={numeric ? min : undefined}
              step={step}
              placeholder={placeholder}
              value={form[name]}
              onChange={handleChange}
              required
            />
          </label>
        ))}
      </div>
      <label>
        Região
        <select name="regionId" value={form.regionId} onChange={handleChange}>
          <option value="">Sem região</option>
          {regions.map((r) => (
            <option key={r.id} value={r.id}>{r.name}</option>
          ))}
        </select>
      </label>
      <ErrorMessage>{error}</ErrorMessage>
      <div className="actions">
        <button type="submit" className="primary">{submitLabel}</button>
        <button type="button" onClick={() => navigate("/collection")}>Cancelar</button>
      </div>
    </form>
  );
}
