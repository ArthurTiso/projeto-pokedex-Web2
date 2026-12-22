import GroupForm from "../components/GroupForm";
import { useAuth } from "../contexts/AuthContext";
import { teamApi } from "../services/api";

export default function TeamsCreate() {
  const { user } = useAuth();

  return (
    <>
      <h1>Criar Novo Time</h1>
      <GroupForm
        nameLabel="Nome do time"
        max={6}
        submitLabel="Criar Time"
        backTo="/teams"
        onSubmit={(data) => teamApi.create({ ...data, userId: user.id })}
      />
    </>
  );
}
