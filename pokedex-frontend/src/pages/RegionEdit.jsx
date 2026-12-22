import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import GroupForm from "../components/GroupForm";
import { regionApi } from "../services/api";

export default function RegionEdit() {
  const { id } = useParams();
  const [region, setRegion] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    regionApi.get(id).then(setRegion).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <ErrorMessage>{error}</ErrorMessage>;
  if (!region) return <p>Carregando...</p>;

  return (
    <>
      <h1>Editar Região</h1>
      <GroupForm
        initial={region}
        nameLabel="Nome da região"
        submitLabel="Salvar Alterações"
        backTo="/regions"
        onSubmit={(data) => regionApi.update(id, data)}
      />
    </>
  );
}
