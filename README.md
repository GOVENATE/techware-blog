# TECHWARE Blog

Frontend de un blog hecho con Next.js (App Router), TypeScript y Tailwind CSS 4.
Consume la [TECHWARE Blog API](https://techware-blog-api.vercel.app/docs).

![Portada del blog](docs/portada.jpg)

## Cómo correrlo

```bash
npm install
cp .env.example .env
npm run dev
```

Abre http://localhost:3000.

## Qué incluye

- Lista de artículos con paginación y detalle con relacionados (el contenido en Markdown se muestra con formato).
- Búsqueda por texto y filtros por categoría y etiqueta, guardados en la URL.
- Registro, inicio y cierre de sesión.
- Comentarios (hay que iniciar sesión).
- Crear, editar y eliminar artículos, con borradores.
- Estados de carga, error, vacío y página 404.

## Carpetas

- `app/`: páginas y server actions.
- `components/`: piezas de la interfaz.
- `lib/`: llamadas a la API, sesión, permisos y tipos.
- `proxy.ts`: protege las rutas privadas.

## Decisiones

- El token se guarda en una cookie `httpOnly`, así el JavaScript del navegador no puede leerlo.
- Las llamadas con sesión salen desde el servidor (server components y server actions).
- El admin puede editar y eliminar cualquier artículo; los demás solo los suyos. La API valida lo mismo.
- Los filtros viven en la URL para poder compartirla y usar el botón de atrás.
- La API no tiene artículos relacionados, así que se muestran los de la misma categoría.

## Pendiente

- La API no tiene endpoints para editar ni borrar comentarios.
- El formulario de artículos todavía no permite elegir etiquetas.
