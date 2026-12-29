import type { Post, User } from "@/lib/types";

// El admin puede con todo; los demás solo con sus propios artículos.
// La API valida lo mismo, esto es para mostrar u ocultar botones.
export function canEdit(user: User | null, post: Post) {
  if (!user) return false;
  return user.role === "admin" || post.author.id === user.id;
}
