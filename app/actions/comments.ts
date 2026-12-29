"use server";

import { revalidatePath } from "next/cache";
import { api, ApiError } from "@/lib/api";
import { authHeaders, getUser } from "@/lib/session";
import type { Comment } from "@/lib/types";

export interface CommentState {
  error?: string;
  message?: string;
  content?: string;
}

export async function createComment(slug: string, _state: CommentState, form: FormData): Promise<CommentState> {
  const content = String(form.get("content")).trim();

  // La API deja comentar como invitado, pero la prueba pide tener sesión
  if (!(await getUser())) return { error: "Inicia sesión para comentar.", content };

  try {
    const { data } = await api<{ data: Comment }>(`/posts/${encodeURIComponent(slug)}/comments`, {
      method: "POST",
      headers: await authHeaders(),
      body: JSON.stringify({ content }),
    });

    revalidatePath(`/posts/${slug}`);
    return { message: data.status === "approved" ? "Comentario publicado." : "Tu comentario quedó en revisión." };
  } catch (error) {
    return { error: error instanceof ApiError ? error.message : "No pudimos enviar el comentario.", content };
  }
}
