import { notFound, redirect } from "next/navigation";
import { PostForm } from "@/components/PostForm";
import { api, ApiError } from "@/lib/api";
import { canEdit } from "@/lib/permissions";
import { authHeaders, getUser } from "@/lib/session";
import type { Category, PostDetail } from "@/lib/types";

export default async function EditPostPage({ params }: PageProps<"/posts/[slug]/editar">) {
  const { slug } = await params;
  const user = await getUser();
  if (!user) redirect("/login");

  const post = await api<{ data: PostDetail }>(`/posts/${encodeURIComponent(slug)}`, {
    headers: await authHeaders(),
  })
    .then((response) => response.data)
    .catch((error) => {
      if (error instanceof ApiError && error.status === 404) notFound();
      throw error;
    });

  // Si el artículo no es suyo, hacemos como que no existe
  if (!canEdit(user, post)) notFound();

  const { data: categories } = await api<{ data: Category[] }>("/categories");

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-4xl font-bold text-emerald-950">Editar artículo</h1>
      <PostForm
        id={post.id}
        categories={categories}
        initial={{
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          categorySlug: post.category.slug,
          coverImageUrl: post.coverImageUrl ?? "",
          status: post.status,
        }}
      />
    </div>
  );
}
