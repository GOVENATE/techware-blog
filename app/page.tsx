import { Filters } from "@/components/Filters";
import { Pagination } from "@/components/Pagination";
import { PostCard } from "@/components/PostCard";
import { api } from "@/lib/api";
import type { CategoryWithCount, Paginated, Post } from "@/lib/types";

// Un parámetro de la URL puede venir repetido (arreglo); solo aceptamos texto
function text(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

// Página principal
export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  // Los filtros salen de la URL
  const filters = {
    q: text(params.q)?.trim(),
    category: text(params.category),
    tag: text(params.tag),
  };
  // Si la página no es un número válido uso la 1
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);

  const query = new URLSearchParams({ limit: "9", page: String(page) });
  if (filters.q) query.set("search", filters.q);
  if (filters.category) query.set("category", filters.category);
  if (filters.tag) query.set("tag", filters.tag);

  // Pido artículos y categorías al mismo tiempo
  const [{ data: posts, pagination }, { data: categories }] = await Promise.all([
    api<Paginated<Post>>(`/posts?${query}`),
    api<{ data: CategoryWithCount[] }>("/categories"),
  ]);

  // El artículo grande solo va en la primera página sin filtros
  const showFeatured = page === 1 && !filters.q && !filters.category && !filters.tag;

  return (
    <>
      <section className="relative overflow-hidden rounded-4xl bg-emerald-950 px-6 py-14 text-white sm:px-12 sm:py-20">
        {/* Manchas de luz decorativas */}
        <div aria-hidden className="absolute -right-20 -top-24 size-80 rounded-full bg-emerald-400/30 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-lime-300/20 blur-3xl" />

        <div className="relative">
          <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-200">
            La revista de TECHWARE
          </span>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-5xl font-bold leading-none sm:text-7xl">
            Ideas que se <span className="italic text-lime-300">construyen</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-emerald-100/80">
            Arquitectura, diseño y desarrollo web, contado por nuestro equipo.
          </p>
        </div>
      </section>

      <Filters categories={categories} filters={filters} />

      {posts.length === 0 ? (
        <p className="mt-10 text-gray-500">No encontramos artículos con esos filtros.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <PostCard key={post.id} post={post} featured={showFeatured && index === 0} />
          ))}
        </div>
      )}

      <Pagination filters={filters} page={page} totalPages={pagination.totalPages} />
    </>
  );
}
