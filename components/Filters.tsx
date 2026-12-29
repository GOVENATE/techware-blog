import Form from "next/form";
import Link from "next/link";
import { homeUrl, type Filters as ActiveFilters } from "@/lib/url";
import type { CategoryWithCount } from "@/lib/types";

interface Props {
  categories: CategoryWithCount[];
  filters: ActiveFilters;
}

// Buscador y botones de categorías. Los filtros se guardan en la URL
export function Filters({ categories, filters }: Props) {
  const { q, category, tag } = filters;

  // Estilo del botón según si está seleccionado
  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      active
        ? "bg-emerald-800 text-white"
        : "bg-white text-gray-700 ring-1 ring-gray-200 hover:ring-emerald-300"
    }`;

  return (
    <div className="mt-8 space-y-4">
      {/* Form de Next: cambia la URL sin recargar la página */}
      <Form action="/" className="flex gap-2">
        <input
          key={q}
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Buscar artículos..."
          aria-label="Buscar artículos"
          className="w-full rounded-full bg-white px-5 py-3 ring-1 ring-gray-200 outline-none focus:ring-2 focus:ring-emerald-500"
        />
        {category && <input type="hidden" name="category" value={category} />}
        {tag && <input type="hidden" name="tag" value={tag} />}
        <button className="rounded-full bg-emerald-800 px-6 font-medium text-white hover:bg-emerald-900">
          Buscar
        </button>
      </Form>

      <nav aria-label="Categorías" className="flex flex-wrap gap-2">
        <Link href={homeUrl({ q, tag })} className={chip(!category)}>
          Todas
        </Link>
        {categories.map((item) => (
          <Link
            key={item.id}
            href={homeUrl({ q, tag, category: item.slug })}
            className={chip(category === item.slug)}
          >
            {item.name} ({item.postsCount})
          </Link>
        ))}
      </nav>

      {tag && (
        <p className="text-sm text-gray-600">
          Etiqueta: <strong>#{tag}</strong>{" "}
          <Link href={homeUrl({ q, category })} className="text-emerald-600 hover:underline">
            Quitar
          </Link>
        </p>
      )}
    </div>
  );
}
