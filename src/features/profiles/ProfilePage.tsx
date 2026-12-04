/** The connected service exposes the signed-in user's posts, not public profiles. */

import { useInfiniteQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../services/auth/auth-service';
import { api } from '../../services/api/api-client';
import { formatRelativeTime } from '../../utils/formatDate';
import { PostMedia } from '../../components/shared/PostMedia';

export function ProfilePage() {
  const { user } = useAuthStore();
  const postsQuery = useInfiniteQuery({
    queryKey: ['own-posts'],
    queryFn: ({ pageParam, signal }) => api.posts.list({ cursor: pageParam, limit: 20 }, signal),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.has_more ? page.next_cursor : undefined,
  });
  const posts = postsQuery.data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <header className="mb-6 border-b border-[var(--color-border)] pb-5">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">Your account</p>
        <h1 className="mt-1 text-2xl font-semibold text-[var(--color-text-primary)]">{user?.email ?? 'Your posts'}</h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Your posts from the connected account.</p>
      </header>

      {postsQuery.isPending && <div className="space-y-4" aria-label="Loading posts" aria-busy="true">{[0, 1, 2].map((item) => <div key={item} className="surface p-5"><div className="skeleton h-4 w-24" /><div className="skeleton mt-4 h-4 w-full" /></div>)}</div>}
      {postsQuery.isError && <section className="surface p-6 text-center" role="alert"><p>Could not load your posts.</p><Button className="mt-4" variant="secondary" onClick={() => void postsQuery.refetch()}>Try again</Button></section>}
      {!postsQuery.isPending && !postsQuery.isError && posts.length === 0 && <div className="surface py-12 text-center text-[var(--color-text-secondary)]">You haven’t published any posts yet.</div>}

      <div className="divide-y divide-[var(--color-border)]">
        {posts.map((post) => (
          <article key={post.id} className="py-5 first:pt-0">
            <div className="flex items-center gap-2">
              <time dateTime={post.created_at} className="font-mono text-xs text-[var(--color-text-muted)]">{formatRelativeTime(post.created_at)}</time>
              <span aria-hidden="true" className="text-[var(--color-text-muted)]">·</span>
              <span className="text-xs text-[var(--color-text-muted)]">{post.visibility}</span>
            </div>
            <Link to={`/posts/${post.id}`} className="post-content mt-2 block leading-7 hover:text-[var(--color-accent)]">{post.content}</Link>
            <PostMedia items={post.media} visibility={post.visibility} />
          </article>
        ))}
      </div>

      {postsQuery.hasNextPage && <div className="mt-5 text-center"><Button variant="ghost" loading={postsQuery.isFetchingNextPage} onClick={() => void postsQuery.fetchNextPage()}>Load more</Button></div>}
      <p className="mt-8 text-xs text-[var(--color-text-muted)]">Public profiles and profile editing are not provided by the current API.</p>
    </main>
  );
}
