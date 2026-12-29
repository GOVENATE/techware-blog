"use client";

import Link from "next/link";
import { deletePost } from "@/app/actions/posts";

// Botones de editar y eliminar
export function PostActions({ id, slug }: { id: string; slug: string }) {
  return (
    <div className="mt-4 flex items-center gap-4 text-sm font-medium">
      <Link href={`/posts/${slug}/editar`} className="text-emerald-700 hover:underline">
        Editar
      </Link>
      <form
        action={deletePost.bind(null, id)}
        onSubmit={(event) => {
          if (!confirm("¿Seguro que quieres eliminar este artículo?")) event.preventDefault();
        }}
      >
        <button className="text-red-600 hover:underline">Eliminar</button>
      </form>
    </div>
  );
}
