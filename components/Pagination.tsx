import Link from "next/link";
import { homeUrl, type Filters } from "@/lib/url";

interface Props {
  filters: Filters;
  page: number;
  totalPages: number;
}

// Botones de anterior y siguiente
export function Pagination({ filters, page, totalPages }: Props) {
  // Si solo hay una página no muestro nada
  if (totalPages <= 1) return null;

  const button = "rounded-full bg-white px-5 py-2 ring-1 ring-gray-200 hover:ring-emerald-300";

  return (
    <nav aria-label="Páginas" className="mt-10 flex items-center justify-center gap-4 text-sm">
      {page > 1 && (
        <Link href={homeUrl({ ...filters, page: page - 1 })} className={button}>
          ← Anterior
        </Link>
      )}
      <span className="text-gray-500">
        Página {page} de {totalPages}
      </span>
      {page < totalPages && (
        <Link href={homeUrl({ ...filters, page: page + 1 })} className={button}>
          Siguiente →
        </Link>
      )}
    </nav>
  );
}
