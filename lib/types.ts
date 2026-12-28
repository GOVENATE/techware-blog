export type Role = "admin" | "author" | "user" ;
export interface author {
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