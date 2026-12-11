import type { DadosPeriodo, Periodo } from "../data/dadosDashboard";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export interface UsuarioLogado {
  nome: string;
  email: string;
  cargo: string;
}

interface LoginResponse {
  access_token: string;
  token_type: string;
  usuario: UsuarioLogado;
}

interface MetricasResponse {
  usuario: string;
  periodo: Periodo;
  dados: DadosPeriodo;
}

export function obterToken(): string | null {
  return localStorage.getItem("gestaopro_token");
}

export function obterUsuario(): UsuarioLogado | null {
  const salvo = localStorage.getItem("gestaopro_usuario");
  return salvo ? JSON.parse(salvo) : null;
}

export function encerrarSessao() {
  localStorage.removeItem("gestaopro_token");
  localStorage.removeItem("gestaopro_usuario");
}

export async function fazerLogin(
  email: string,
  senha: string,
): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  });

  if (!response.ok) {
    const erro = await response.json().catch(() => ({}));
    throw new Error(erro.detail || "Erro ao fazer login");
  }

  const data: LoginResponse = await response.json();
  localStorage.setItem("gestaopro_token", data.access_token);
  localStorage.setItem("gestaopro_usuario", JSON.stringify(data.usuario));
  return data;
}

export async function buscarMetricas(
  periodo: Periodo,
): Promise<MetricasResponse> {
  const token = obterToken();

  const response = await fetch(
    `${API_URL}/dashboard/metricas?periodo=${periodo}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (response.status === 401 || response.status === 403) {
    encerrarSessao();
    window.location.href = "/login";
    throw new Error("Sessão expirada");
  }

  if (!response.ok) {
    throw new Error("Não foi possível carregar as métricas");
  }

  return response.json();
}
export interface Cliente {
  id: number;
  nome: string;
  email: string;
  status: "Novo" | "Recorrente" | "Inativo";
  pedidos: number;
  total_gasto: string;
}

export async function buscarClientes(): Promise<Cliente[]> {
  const token = obterToken();
  const response = await fetch(`${API_URL}/clientes`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (response.status === 401 || response.status === 403) {
    encerrarSessao();
    window.location.href = "/login";
    throw new Error("Sessão expirada");
  }

  if (!response.ok) throw new Error("Erro ao carregar clientes");
  return response.json();
}

export async function buscarPerfil(): Promise<UsuarioLogado> {
  const token = obterToken();
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (response.status === 401 || response.status === 403) {
    encerrarSessao();
    window.location.href = "/login";
    throw new Error("Sessão expirada");
  }

  if (!response.ok) throw new Error("Erro ao carregar perfil");
  return response.json();
}
export interface NovoClientePayload {
  nome: string;
  email: string;
  status: Cliente["status"];
  pedidos: number;
  total_gasto: string;
}

export async function criarCliente(
  payload: NovoClientePayload,
): Promise<Cliente> {
  const token = obterToken();
  const response = await fetch(`${API_URL}/clientes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (response.status === 401 || response.status === 403) {
    encerrarSessao();
    window.location.href = "/login";
    throw new Error("Sessão expirada");
  }

  if (!response.ok) {
    const erro = await response.json().catch(() => ({}));
    throw new Error(erro.detail || "Erro ao cadastrar cliente");
  }

  return response.json();
}
export async function fazerCadastro(
  nome: string,
  email: string,
  senha: string,
): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha }),
  });

  if (!response.ok) {
    const erro = await response.json().catch(() => ({}));
    throw new Error(erro.detail || "Erro ao criar conta");
  }

  const data: LoginResponse = await response.json();
  localStorage.setItem("gestaopro_token", data.access_token);
  localStorage.setItem("gestaopro_usuario", JSON.stringify(data.usuario));
  return data;
}
