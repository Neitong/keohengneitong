import postsData from "@/data/posts.json";

export type PostSummary = {
  id: string;
  slug: string;
  title: string;
  summary?: string;
  image?: string;
  publishedAt?: string;
  updatedAt?: string;
  tags: string[];
  readingTime: string;
  draft: boolean;
  coAuthors?: string[];
  views?: number;
};

export type PostDetail = PostSummary & {
  content: string;
};

type RawPost = Partial<PostDetail> & {
  id?: string;
  slug: string;
  title: string;
};

function normalizePost(post: RawPost): PostDetail {
  return {
    id: post.id ?? post.slug,
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    image: post.image,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    tags: Array.isArray(post.tags) ? post.tags : [],
    readingTime: post.readingTime ?? "1 min",
    draft: Boolean(post.draft),
    coAuthors: Array.isArray(post.coAuthors) ? post.coAuthors : undefined,
    views: typeof post.views === "number" ? post.views : 0,
    content: post.content ?? "",
  };
}

function getLocalPosts(): PostDetail[] {
  const rawPosts = Array.isArray(postsData.posts) ? (postsData.posts as RawPost[]) : [];

  return rawPosts
    .map(normalizePost)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export async function getPosts(limit?: number): Promise<PostSummary[]> {
  const posts = getLocalPosts();
  return limit ? posts.slice(0, limit) : posts;
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const posts = getLocalPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}
