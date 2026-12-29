// La dirección de la API viene del .env
const API_URL = process.env.API_URL!;

// Error que además guarda el código (401, 404, etc.)
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// Todas las llamadas a la API pasan por aquí
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      // Solo se declara JSON cuando de verdad mandamos un cuerpo
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (!res.ok) {
    // La API explica el error en "message"
    const body = await res.json().catch(() => null);
    throw new ApiError(res.status, body?.message ?? `Error ${res.status} en ${path}`);
  }
  return res.json();
}