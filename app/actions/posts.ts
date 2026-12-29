"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { authHeaders } from "@/lib/session";
import type { PostDetail } from "@/lib/types";

export interface PostValues {
  title: string;
  excerpt: string;
  content: string;
  categorySlug: string;
  coverImageUrl: string;
  status: string;
}

export interface PostState {
  error?: string;
  values?: PostValues;
}

// Crea el artículo, o lo edita si viene el id
export async function savePost(id: string | null, _state: PostState, form: FormData): Promise<PostState> {
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const values: PostValues = {
    title: field("title"),
    excerpt: field("excerpt"),
    content: field("content"),
    categorySlug: field("categorySlug"),
    coverImageUrl: field("coverImageUrl"),
    status: field("status"),
  };

  let slug: string;
  try {
    const { data } = await api<{ data: PostDetail }>(id ? `/posts/${id}` : "/posts", {
      method: id ? "PATCH" : "POST",
      headers: await authHeaders(),
      body: JSON.stringify({ ...values, coverImageUrl: values.coverImageUrl || null }),
    });
    slug = data.slug;
  } catch (error) {
    return { error: error instanceof ApiError ? error.message : "No pudimos guardar el artículo.", values };
  }

  redirect(`/posts/${slug}`);
}

export async function deletePost(id: string) {
  await api(`/posts/${id}`, { method: "DELETE", headers: await authHeaders() });
  redirect("/mis-articulos");
}
