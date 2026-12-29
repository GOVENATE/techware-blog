import { NextResponse, type NextRequest } from "next/server";

// Primer filtro de rutas privadas; la página vuelve a validar el token con la API
export function proxy(request: NextRequest) {
  if (!request.cookies.has("token")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/perfil/:path*", "/escribir", "/mis-articulos", "/posts/:slug/editar"],
};
