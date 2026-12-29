import Link from "next/link";

// Página 404
export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-3 text-gray-600">No encontramos lo que buscas.</p>
      <Link href="/" className="mt-6 inline-block text-emerald-600 hover:underline">
        Volver al inicio
      </Link>
    </div>
  );
}
