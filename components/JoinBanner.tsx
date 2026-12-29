import Link from "next/link";

// Invitación a registrarse, al final de la portada
export function JoinBanner() {
  return (
    <section className="relative mt-20 overflow-hidden rounded-4xl bg-neutral-900 px-8 py-12 text-white sm:px-12">
      <div aria-hidden className="absolute -right-10 -top-16 size-72 rounded-full bg-lime-300/30 blur-3xl" />
      <h2 className="relative text-4xl font-medium leading-tight tracking-tight">
        Sé parte de la
        <br />
        <span className="text-lime-300">conversación</span>
      </h2>
      <p className="relative mt-3 text-sm text-neutral-300">Crea tu cuenta para comentar y publicar.</p>
      <Link href="/registro" className="relative mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-900 hover:bg-lime-300">
        Unirme →
      </Link>
    </section>
  );
}
