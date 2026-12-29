"use client";

// Pantalla de error con botón para reintentar
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="py-20 text-center">
      <h2 className="text-2xl font-bold">Algo salió mal</h2>
      <p className="mt-2 text-gray-600">No pudimos cargar la información.</p>
      <button
        onClick={() => retry()}
        className="mt-6 rounded-full bg-neutral-900 px-5 py-2 text-white hover:bg-neutral-700"
      >
        Reintentar
      </button>
    </div>
  );
}
