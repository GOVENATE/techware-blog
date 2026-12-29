import { Filters } from "@/components/Filters";
import { Hero } from "@/components/Hero";
import { JoinBanner } from "@/components/JoinBanner";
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

  // La portada grande solo va en la primera página sin filtros
  const isHome = page === 1 && !filters.q && !filters.category && !filters.tag;
  const featured = isHome ? posts[0] : undefined;
  // El destacado ya se ve arriba, así que no se repite en la cuadrícula
  const list = featured ? posts.slice(1) : posts;

  return (
    <>
      {featured && <Hero post={featured} total={pagination.total} />}

      <section className="mt-16">
        <p className="text-xs uppercase tracking-widest text-neutral-500">Explorar</p>
        <h2 className="mt-1 text-4xl font-medium tracking-tight">
          {isHome ? "Lo más reciente" : "Artículos"}
        </h2>

        <Filters categories={categories} filters={filters} />

        {posts.length === 0 ? (
          <p className="mt-10 text-neutral-500">No encontramos artículos con esos filtros.</p>
        ) : (
          <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        <Pagination filters={filters} page={page} totalPages={pagination.totalPages} />
      </section>

      {isHome && <JoinBanner />}
    </>
  );
}
