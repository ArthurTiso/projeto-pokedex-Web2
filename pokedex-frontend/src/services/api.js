import { createGuestApi } from "./guestApi";

// Mesmo domínio do front-end: em dev o Vite faz proxy de /api; na Vercel, o vercel.json roteia.
const API_URL = import.meta.env.VITE_API_URL || "/api";

async function serverRequest(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: body && { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Erro de conexão com o servidor.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Erros de validação (Zod) chegam como lista: mostra a primeira mensagem
    const message = Array.isArray(data.message) ? data.message[0]?.message : data.message;
    throw new Error(message || "Erro inesperado no servidor.");
  }
  return data;
}

// Na sessão de convidado, as chamadas vão para a API em memória
let guestRequest = null;

export function startGuestSession() {
  guestRequest = createGuestApi();
}

export function endGuestSession() {
  guestRequest = null;
}

const request = (path, options) => (guestRequest || serverRequest)(path, options);

function crud(path) {
  return {
    get: (id) => request(`${path}/${id}`),
    create: (body) => request(path, { method: "POST", body }),
    update: (id, body) => request(`${path}/${id}`, { method: "PUT", body }),
    remove: (id) => request(`${path}/${id}`, { method: "DELETE" }),
  };
}

export const authApi = {
  login: (body) => serverRequest("/auth/login", { method: "POST", body }),
  signUp: (body) => serverRequest("/auth/signup", { method: "POST", body }),
};

export const pokemonApi = { ...crud("/pokemons"), list: () => request("/pokemons") };
export const regionApi = { ...crud("/regions"), list: () => request("/regions") };
export const teamApi = {
  ...crud("/teams"),
  listByUser: (userId) => request(`/teams?userId=${userId}`),
};
