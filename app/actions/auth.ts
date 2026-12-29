"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { getToken, TOKEN_COOKIE } from "@/lib/session";

export interface AuthState {
  error?: string;
  name?: string;
  email?: string;
}

// Pide el token y lo guarda en una cookie
async function startSession(path: string, body: Record<string, string>) {
  const { data } = await api<{ data: { accessToken: string } }>(path, {
    method: "POST",
    body: JSON.stringify(body),
  });

  // httpOnly: el JavaScript del navegador no puede leer el token
  const store = await cookies();
  store.set(TOKEN_COOKIE, data.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

function errorMessage(error: unknown) {
  return error instanceof ApiError ? error.message : "No pudimos conectar con el servidor.";
}

// Si sale bien manda al perfil, si no regresa el error
export async function login(_state: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email"));
  const password = String(form.get("password"));

  try {
    await startSession("/auth/login", { email, password });
  } catch (error) {
    return { error: errorMessage(error), email };
  }

  redirect("/perfil");
}

// Igual que login, pero también manda el nombre
export async function register(_state: AuthState, form: FormData): Promise<AuthState> {
  const name = String(form.get("name"));
  const email = String(form.get("email"));
  const password = String(form.get("password"));

  try {
    await startSession("/auth/register", { name, email, password });
  } catch (error) {
    return { error: errorMessage(error), name, email };
  }

  redirect("/perfil");
}

// Cierra la sesión y regresa al inicio
export async function logout() {
  const token = await getToken();

  if (token) {
    // Si la API falla, igual cerramos la sesión de este lado
    await api("/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => null);
  }

  const store = await cookies();
  store.delete(TOKEN_COOKIE);
  redirect("/");
}
