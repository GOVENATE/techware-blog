import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { getUser } from "@/lib/session";

// Parte derecha del menú: cambia si hay sesión o no
export async function UserMenu() {
  const user = await getUser();

  if (!user) {
    return (
      <div className="flex items-center gap-3 whitespace-nowrap text-sm font-medium sm:gap-4">
        <Link href="/login" className="hover:text-emerald-600">
          Entrar
        </Link>
        <Link href="/registro" className="rounded-full bg-emerald-800 px-4 py-2 text-white hover:bg-emerald-900">
          Registrarme
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 whitespace-nowrap text-sm font-medium sm:gap-4">
      {/* En celular estos enlaces están en el perfil */}
      <Link href="/escribir" className="hidden hover:text-emerald-600 sm:block">
        Escribir
      </Link>
      <Link href="/mis-articulos" className="hidden hover:text-emerald-600 sm:block">
        {user.role === "admin" ? "Todos los artículos" : "Mis artículos"}
      </Link>
      <Link href="/perfil" className="max-w-24 truncate hover:text-emerald-600 sm:max-w-32">
        {user.name}
      </Link>
      <form action={logout}>
        <button className="text-gray-500 hover:text-red-600">Salir</button>
      </form>
    </div>
  );
}
