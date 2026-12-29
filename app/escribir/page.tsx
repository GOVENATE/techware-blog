import { redirect } from "next/navigation";
import { PostForm } from "@/components/PostForm";
import { api } from "@/lib/api";
import { getUser } from "@/lib/session";
import type { Category } from "@/lib/types";

export default async function NewPostPage() {
  if (!(await getUser())) redirect("/login");
  const { data: categories } = await api<{ data: Category[] }>("/categories");

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-4xl font-bold text-emerald-950">Nuevo artículo</h1>
      <PostForm categories={categories} />
    </div>
  );
}
