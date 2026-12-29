import Link from "next/link";
import { notFound } from "next/navigation";
import { Comments } from "@/components/Comments";
import { PostActions } from "@/components/PostActions";
import { PostCard } from "@/components/PostCard";
import { api, ApiError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { canEdit } from "@/lib/permissions";
import { authHeaders, getUser } from "@/lib/session";
import type { Paginated, Post, PostDetail } from "@/lib/types";

// Trae un artículo y si no existe muestra el 404
async function getPost(slug: string) {
  try {
    // Con token la API también deja ver los borradores propios
    const { data } = await api<{ data: PostDetail }>(`/posts/${encodeURIComponent(slug)}`, {
      headers: await authHeaders(),
    });
    return data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

// Página de detalle
export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  const user = await getUser();

  // La API no tiene "relacionados": usamos los de la misma categoría
  const { data } = await api<Paginated<Post>>(`/posts?category=${post.category.slug}&limit=4`);
  const related = data.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <>
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-emerald-600 hover:underline">
          ← Volver
        </Link>

        <p className="mt-6 text-sm font-medium text-emerald-700">{post.category.name}</p>
        <h1 className="mt-2 text-balance font-serif text-4xl font-bold text-emerald-950 sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-gray-500">
          {post.author.name} · {formatDate(post.publishedAt ?? post.createdAt)} ·{" "}
          {post.readingTimeMinutes} min de lectura
        </p>

        {canEdit(user, post) && <PostActions id={post.id} slug={post.slug} />}

        {post.coverImageUrl && (
          <img src={post.coverImageUrl} alt="" className="mt-8 w-full rounded-2xl object-cover" />
        )}

        {/* El contenido viene en Markdown; por ahora se muestra como texto */}
        <div className="mt-8 whitespace-pre-wrap break-words leading-relaxed text-gray-800">
          {post.content}
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag.id}>
              <Link
                href={`/?tag=${tag.slug}`}
                className="block rounded-full bg-gray-200 px-3 py-1 text-xs hover:bg-emerald-100"
              >
                #{tag.name}
              </Link>
            </li>
          ))}
        </ul>

        <Comments slug={post.slug} user={user} />
      </article>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-3xl font-bold text-emerald-950">Artículos relacionados</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
