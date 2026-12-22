import GroupForm from "../components/GroupForm";
import { regionApi } from "../services/api";

export default function RegionCreate() {
  return (
    <>
      <h1>Criar Nova Região</h1>
      <GroupForm
        nameLabel="Nome da região"
        submitLabel="Salvar"
        backTo="/regions"
        onSubmit={regionApi.create}
      />
    </>
  );
}
