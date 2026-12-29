// Tipos de lo que responde la API
export type Role = "admin" | "author" | "user" ;
export interface Author {
    id: string;
    name: string;
    role: Role;
    bio: string | null;
    avatarUrl: string | null;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string | null;
}

export interface Tag {
    id: string;
    name: string;
    slug: string;
}

export interface Post {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    coverImageUrl: string | null;
    status: "draft" | "published";
    featured: boolean;
    readingTimeMinutes: number;
    publishedAt: string | null;
    createdAt: string;
    updatedAt: string;
    author: Author;
    category: Category;
    tags: Tag[];
    commentsCount: number;
}

export interface Paginated<T> {
    data: T[];
    pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface PostDetail extends Post {
  content: string;
}

export interface CategoryWithCount extends Category {
  postsCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  bio: string | null;
  avatarUrl: string | null;
  createdAt: string;
}

export interface Comment {
  id: string;
  content: string;
  status: "approved" | "pending" | "rejected";
  authorName: string;
  createdAt: string;
}
