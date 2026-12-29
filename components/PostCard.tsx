import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/types";

// Tarjeta de un artículo. Con featured sale en grande
export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-emerald-950 text-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-950/30 ${
        featured ? "min-h-120 sm:col-span-2 lg:col-span-3" : "min-h-96"
      }`}
    >
      {/* La imagen queda al fondo y el texto encima */}
      {post.coverImageUrl && (
        <img
          src={post.coverImageUrl}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover transition duration-700 group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-emerald-950 via-emerald-950/75 to-emerald-950/10" />

      <div className="flex flex-col gap-3 p-6 sm:p-8">
        <span className="w-fit rounded-full bg-lime-300 px-3 py-1 text-xs font-semibold text-emerald-950">
          {post.category.name}
        </span>

        <h2
          className={`text-balance font-serif font-bold leading-tight ${
            featured ? "max-w-3xl text-3xl sm:text-5xl" : "text-2xl"
          }`}
        >
          {/* after:inset-0 hace que toda la tarjeta sea clicable */}
          <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h2>

        <p className={`text-emerald-50/80 ${featured ? "line-clamp-3 max-w-2xl" : "line-clamp-2 text-sm"}`}>
          {post.excerpt}
        </p>

        <p className="text-xs text-emerald-100/70">
          {post.author.name} · {formatDate(post.publishedAt ?? post.createdAt)} ·{" "}
          {post.readingTimeMinutes} min
        </p>
      </div>
    </article>
  );
}
