import { createContext, useContext, useState } from "react";
import { endGuestSession, startGuestSession } from "../services/api";

const AuthContext = createContext();

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  // Lido já no primeiro render para não perder a sessão ao recarregar a página
  const [user, setUser] = useState(loadUser);

  function login(userData) {
    endGuestSession();
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  }

  // O convidado existe só na memória: não vai para o localStorage
  function loginAsGuest() {
    startGuestSession();
    setUser({ id: 0, name: "Convidado", guest: true, collection: {} });
  }

  function logout() {
    endGuestSession();
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, loginAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
