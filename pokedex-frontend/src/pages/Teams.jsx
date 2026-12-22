import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { useAuth } from "../contexts/AuthContext";
import { teamApi } from "../services/api";

export default function Teams() {
  const { user } = useAuth();
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    teamApi
      .listByUser(user.id)
      .then(setTeams)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user.id]);

  const handleDelete = async (id) => {
    if (!window.confirm("Deseja realmente deletar este time?")) return;
    try {
      await teamApi.remove(id);
      setTeams((prev) => prev.filter((team) => team.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Carregando times...</p>;

  return (
    <>
      <header className="page-header">
        <h1>Seus Times</h1>
        <Link className="button primary" to="/teams/create">Criar Novo Time</Link>
      </header>
      <ErrorMessage>{error}</ErrorMessage>
      {!error && teams.length === 0 && <p>Você ainda não tem times.</p>}

      <ul className="grid wide">
        {teams.map((team) => (
          <li key={team.id} className="card">
            <h2>{team.name}</h2>
            <p>{team.pokemons.map((p) => p.name).join(", ") || "Sem pokémons no time"}</p>
            <div className="actions">
              <Link className="button" to={`/teams/${team.id}`}>Ver</Link>
              <Link className="button" to={`/teams/edit/${team.id}`}>Editar</Link>
              <button className="danger" onClick={() => handleDelete(team.id)}>Deletar</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
