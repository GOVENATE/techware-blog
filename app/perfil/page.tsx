import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";

// Página privada, solo entra quien tiene sesión
export default async function ProfilePage() {
  const user = await getUser();
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-md rounded-3xl bg-white p-8 ring-1 ring-gray-200">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p className="mt-1 text-gray-600">{user.email}</p>
      <span className="mt-4 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
        {user.role}
      </span>
      {user.bio && <p className="mt-4 text-gray-700">{user.bio}</p>}

      <div className="mt-6 flex gap-4 text-sm font-medium text-emerald-700">
        <Link href="/escribir">Escribir artículo</Link>
        <Link href="/mis-articulos">{user.role === "admin" ? "Todos los artículos" : "Mis artículos"}</Link>
      </div>
    </div>
  );
}
