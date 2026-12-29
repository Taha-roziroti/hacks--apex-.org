export interface ForumPost {
  slug: string;
  title: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  body: string[];
  sourceTitle?: string;
  sourcePath?: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
}

/** Legacy TS forum threads removed — CS2 threads live in content/pages/forum/*.md */
export const forumPosts: ForumPost[] = [];

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((post) => post.slug === slug);
}