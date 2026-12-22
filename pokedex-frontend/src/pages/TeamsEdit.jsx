import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import GroupForm from "../components/GroupForm";
import { teamApi } from "../services/api";

export default function TeamsEdit() {
  const { id } = useParams();
  const [team, setTeam] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    teamApi.get(id).then(setTeam).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <ErrorMessage>{error}</ErrorMessage>;
  if (!team) return <p>Carregando...</p>;

  return (
    <>
      <h1>Editar Time</h1>
      <GroupForm
        initial={team}
        nameLabel="Nome do time"
        max={6}
        submitLabel="Salvar Alterações"
        backTo="/teams"
        onSubmit={(data) => teamApi.update(id, data)}
      />
    </>
  );
}
