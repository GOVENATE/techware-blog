import Link from "next/link";
import { redirect } from "next/navigation";
import { PostActions } from "@/components/PostActions";
import { api } from "@/lib/api";
import { authHeaders, getUser } from "@/lib/session";
import type { Paginated, Post } from "@/lib/types";

export default async function MyPostsPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  // status=all incluye borradores. El admin ve los de todos
  const query = new URLSearchParams({ status: "all", limit: "50" });
  if (user.role !== "admin") query.set("authorId", user.id);

  const { data: posts } = await api<Paginated<Post>>(`/posts?${query}`, { headers: await authHeaders() });

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-4xl font-bold text-emerald-950">
        {user.role === "admin" ? "Todos los artículos" : "Mis artículos"}
      </h1>
      <Link href="/escribir" className="mt-4 inline-block rounded-full bg-emerald-800 px-5 py-2 text-sm font-medium text-white">
        Nuevo artículo
      </Link>

      {posts.length === 0 ? (
        <p className="mt-6 text-gray-500">Todavía no tienes artículos.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {posts.map((post) => (
            <li key={post.id} className="rounded-2xl bg-white p-5 ring-1 ring-gray-200">
              <span className="text-xs font-semibold uppercase text-emerald-700">
                {post.status === "draft" ? "Borrador" : "Publicado"}
              </span>
              <h2 className="font-serif text-xl font-bold">
                <Link href={`/posts/${post.slug}`}>{post.title}</Link>
              </h2>
              <PostActions id={post.id} slug={post.slug} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
