import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function GuestBanner() {
  const { user } = useAuth();
  if (!user?.guest) return null;

  return (
    <p className="guest-banner">
      Você está como convidado: nada é salvo, e tudo some ao sair ou recarregar a página.{" "}
      <Link to="/register">Criar conta</Link>
    </p>
  );
}
