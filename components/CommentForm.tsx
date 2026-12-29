"use client";

import { useActionState } from "react";
import { createComment, type CommentState } from "@/app/actions/comments";

export function CommentForm({ slug }: { slug: string }) {
  // bind manda el slug a la acción junto con el formulario
  const [state, action, pending] = useActionState<CommentState, FormData>(createComment.bind(null, slug), {});

  return (
    <form action={action} className="mt-4 space-y-3">
      <textarea
        name="content"
        required
        minLength={3}
        maxLength={2000}
        rows={3}
        defaultValue={state.content}
        aria-label="Tu comentario"
        placeholder="Escribe tu comentario..."
        className="w-full rounded-2xl bg-white p-4 ring-1 ring-gray-200 outline-none focus:ring-2 focus:ring-emerald-500"
      />
      {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      {state.message && <p role="status" className="text-sm text-emerald-700">{state.message}</p>}
      <button disabled={pending} className="rounded-full bg-emerald-800 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-900 disabled:opacity-60">
        {pending ? "Enviando..." : "Comentar"}
      </button>
    </form>
  );
}
