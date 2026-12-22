import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import TypeBadges from "../components/TypeBadges";
import { teamApi } from "../services/api";

export default function TeamDetails() {
  const { id } = useParams();
  const [team, setTeam] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    teamApi.get(id).then(setTeam).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <ErrorMessage>{error}</ErrorMessage>;
  if (!team) return <p>Carregando time...</p>;

  return (
    <>
      <header className="page-header">
        <h1>Time: {team.name}</h1>
        <Link className="button" to="/teams">Voltar</Link>
      </header>
      {team.pokemons.length === 0 && <p>Sem pokémons no time</p>}
      <ul className="grid">
        {team.pokemons.map((poke) => (
          <li key={poke.id} className="card">
            <small>#{String(poke.number).padStart(3, "0")}</small>
            <h2>{poke.name}</h2>
            <TypeBadges type={poke.type} />
          </li>
        ))}
      </ul>
    </>
  );
}
