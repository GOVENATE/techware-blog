import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/types";

// Tarjeta de un artículo
export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative">
      <div className="relative overflow-hidden rounded-3xl bg-neutral-200">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt=""
            className="aspect-4/5 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="aspect-4/5 w-full" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-xs font-medium backdrop-blur-md">
          {post.category.name}
        </span>
      </div>

      <h3 className="mt-4 text-balance text-lg font-medium leading-snug tracking-tight">
        {/* after:inset-0 hace que toda la tarjeta sea clicable */}
        <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>

      <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
        {post.author.avatarUrl && (
          <img src={post.author.avatarUrl} alt="" className="size-7 rounded-full bg-neutral-200" />
        )}
        <span>
          {post.author.name} · {formatDate(post.publishedAt ?? post.createdAt)}
        </span>
      </div>
    </article>
  );
}
