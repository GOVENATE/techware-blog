import { cookies } from "next/headers";
import { api } from "@/lib/api";
import type { User } from "@/lib/types";

// Nombre de la cookie donde guardo el token
export const TOKEN_COOKIE = "token";

// Lee el token de la cookie
export async function getToken() {
  const store = await cookies();
  return store.get(TOKEN_COOKIE)?.value;
}

// Encabezado con el token, solo si la sesión sigue siendo válida
export async function authHeaders(): Promise<HeadersInit> {
  const user = await getUser();
  if (!user) return {};
  return { Authorization: `Bearer ${await getToken()}` };
}

// Devuelve el usuario de la sesión, o null si no hay o el token ya no sirve
export async function getUser(): Promise<User | null> {
  const token = await getToken();
  if (!token) return null;

  try {
    const { data } = await api<{ data: User }>("/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  } catch {
    return null;
  }
}
