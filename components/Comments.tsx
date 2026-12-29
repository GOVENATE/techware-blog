import Link from "next/link";
import { CommentForm } from "@/components/CommentForm";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { authHeaders } from "@/lib/session";
import type { Comment, Paginated, User } from "@/lib/types";

// Lista de comentarios y, si hay sesión, el formulario
export async function Comments({ slug, user }: { slug: string; user: User | null }) {
  const { data: comments, pagination } = await api<Paginated<Comment>>(
    `/posts/${encodeURIComponent(slug)}/comments?sort=desc&limit=50`,
    { headers: await authHeaders() },
  );

  return (
    <section className="mt-12 border-t border-gray-200 pt-8">
      <h2 className="font-serif text-2xl font-bold text-emerald-950">Comentarios ({pagination.total})</h2>

      {user ? (
        <CommentForm slug={slug} />
      ) : (
        <p className="mt-4 text-sm text-gray-600">
          <Link href="/login" className="text-emerald-700 underline">
            Inicia sesión
          </Link>{" "}
          para comentar.
        </p>
      )}

      {comments.length === 0 ? (
        <p className="mt-6 text-gray-500">Todavía no hay comentarios.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {comments.map((comment) => (
            <li key={comment.id} className="rounded-2xl bg-white p-4 ring-1 ring-gray-200">
              <p className="text-sm font-semibold">
                {comment.authorName}
                <span className="ml-2 font-normal text-gray-500">{formatDate(comment.createdAt)}</span>
              </p>
              <p className="mt-2 whitespace-pre-wrap break-words text-gray-700">{comment.content}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
