"use client";

import { useActionState } from "react";
import { savePost, type PostState, type PostValues } from "@/app/actions/posts";
import type { Category } from "@/lib/types";

const input =
  "mt-1 w-full rounded-xl bg-white px-4 py-3 font-normal ring-1 ring-gray-200 outline-none focus:ring-2 focus:ring-emerald-500";

interface Props {
  id?: string;
  initial?: PostValues;
  categories: Category[];
}

// Sirve para crear y para editar
export function PostForm({ id, initial, categories }: Props) {
  const [state, action, pending] = useActionState<PostState, FormData>(savePost.bind(null, id ?? null), {});
  const values = state.values ?? initial;

  return (
    <form action={action} className="mt-6 space-y-4 text-sm font-medium">
      <label className="block">
        Título
        <input name="title" required minLength={5} maxLength={180} defaultValue={values?.title} className={input} />
      </label>
      <label className="block">
        Resumen
        <textarea name="excerpt" required minLength={10} maxLength={400} rows={2} defaultValue={values?.excerpt} className={input} />
      </label>
      <label className="block">
        Contenido
        <textarea name="content" required minLength={20} rows={12} defaultValue={values?.content} className={input} />
      </label>
      <label className="block">
        Categoría
        <select name="categorySlug" defaultValue={values?.categorySlug} className={input}>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        URL de la imagen (opcional)
        <input name="coverImageUrl" type="url" defaultValue={values?.coverImageUrl} className={input} />
      </label>
      <label className="block">
        Estado
        <select name="status" defaultValue={values?.status ?? "draft"} className={input}>
          <option value="draft">Borrador</option>
          <option value="published">Publicado</option>
        </select>
      </label>

      {state.error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-700">{state.error}</p>}

      <button disabled={pending} className="rounded-full bg-emerald-800 px-6 py-3 text-white hover:bg-emerald-900 disabled:opacity-60">
        {pending ? "Guardando..." : "Guardar"}
      </button>
    </form>
  );
}
