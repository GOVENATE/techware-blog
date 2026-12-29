export interface Filters {
  q?: string;
  category?: string;
  tag?: string;
  page?: number;
}

// Arma la URL de la portada con los filtros activos
export function homeUrl({ q, category, tag, page }: Filters) {
  const params = new URLSearchParams();

  if (q) params.set("q", q);
  if (category) params.set("category", category);
  if (tag) params.set("tag", tag);
  if (page && page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `/?${query}` : "/";
}
