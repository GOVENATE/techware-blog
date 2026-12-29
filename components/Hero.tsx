import Link from "next/link";
import type { Post } from "@/lib/types";

// Portada con el artículo destacado
export function Hero({ post, total }: { post: Post; total: number }) {
  return (
    <section className="grid items-center gap-10 py-6 lg:grid-cols-2">
      <div>
        <h1 className="text-balance text-6xl font-medium leading-none tracking-tighter sm:text-7xl">
          Ideas que se construyen
        </h1>
        <p className="mt-5 text-xl text-neutral-500">Lee. Aprende. Comparte.</p>
        <Link
          href={`/posts/${post.slug}`}
          className="group mt-8 inline-flex items-center gap-6 rounded-full bg-neutral-900 py-2 pl-6 pr-2 text-sm font-medium text-white"
        >
          Leer el destacado
          <span aria-hidden className="grid size-8 place-items-center rounded-full bg-white text-neutral-900 transition group-hover:bg-lime-300">
            →
          </span>
        </Link>
      </div>

      <div className="relative">
        {/* Círculo lima detrás de la imagen */}
        <div aria-hidden className="absolute -left-6 -top-6 size-48 rounded-full bg-lime-300" />
        {post.coverImageUrl ? (
          <img src={post.coverImageUrl} alt="" className="relative aspect-4/3 w-full rounded-4xl object-cover" />
        ) : (
          <div className="relative aspect-4/3 w-full rounded-4xl bg-neutral-200" />
        )}
        <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/85 p-4 backdrop-blur-md">
          <p className="font-medium leading-snug">{post.title}</p>
          <p className="mt-1 text-xs text-neutral-500">
            {post.author.name} · {total} artículos publicados
          </p>
        </div>
      </div>
    </section>
  );
}
