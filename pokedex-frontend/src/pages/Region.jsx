import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { regionApi } from "../services/api";

export default function Region() {
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    regionApi
      .list()
      .then(setRegions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Deseja realmente deletar esta região?")) return;
    try {
      await regionApi.remove(id);
      setRegions((prev) => prev.filter((region) => region.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Carregando regiões...</p>;

  return (
    <>
      <header className="page-header">
        <h1>Regiões</h1>
        <Link className="button primary" to="/regions/create">Criar Nova Região</Link>
      </header>
      <ErrorMessage>{error}</ErrorMessage>

      <ul className="grid wide">
        {regions.map((region) => (
          <li key={region.id} className="card">
            <h2>{region.name}</h2>
            {region.pokemons.length > 0 ? (
              <ul className="list">
                {region.pokemons.map((poke) => (
                  <li key={poke.id}>
                    {poke.name} <small>#{poke.number} · {poke.type}</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Não há pokémons nesta região.</p>
            )}
            <div className="actions">
              <Link className="button" to={`/regions/edit/${region.id}`}>Editar</Link>
              <button className="danger" onClick={() => handleDelete(region.id)}>Deletar</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
