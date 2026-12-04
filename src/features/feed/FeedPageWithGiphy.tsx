/** Main chronological public feed. */

import { useInfiniteQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api } from '../../services/api/api-client';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { formatRelativeTime } from '../../utils/formatDate';
import { PostMedia } from '../../components/shared/PostMedia';
import { PostContent } from '../../components/shared/PostContent';

function getPostCreatedAt(post: { created_at?: string; createdAt?: string }): string {
  return post.created_at ?? post.createdAt ?? '';
}

export function FeedPage() {
  const feed = useInfiniteQuery({
    queryKey: ['public-feed'],
    queryFn: ({ pageParam, signal }) => api.public.feed(pageParam, 20, signal),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.has_more ? page.next_cursor : undefined,
  });

  const posts = feed.data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <header className="mb-6 border-b border-[var(--color-border)] pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">A little less noise</p>
        <h1 className="mt-1 text-2xl font-semibold text-[var(--color-text-primary)]">Latest</h1>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">A chronological stream of public thoughts.</p>
      </header>

      {feed.isPending && <FeedSkeleton />}

      {feed.isError && (
        <Card className="p-6 text-center" role="alert">
          <p className="text-[var(--color-text-primary)]">The feed could not be loaded.</p>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Check your connection and try again.</p>
          <Button className="mt-4" variant="secondary" onClick={() => void feed.refetch()}>Try again</Button>
        </Card>
      )}

      {!feed.isPending && !feed.isError && posts.length === 0 && (
        <Card className="py-12 text-center">
          <p className="text-[var(--color-text-secondary)]">Nothing here yet. Enjoy the quiet.</p>
        </Card>
      )}

      <div className="divide-y divide-[var(--color-border)]" role="feed" aria-label="Latest public posts">
        {posts.map((post) => {
          const createdAt = getPostCreatedAt(post);
          return (
            <article key={post.id} className="py-5 first:pt-0" aria-label={`Post from ${formatRelativeTime(createdAt)}`}>
              <time className="font-mono text-xs text-[var(--color-text-muted)]" dateTime={createdAt}>
                {formatRelativeTime(createdAt)}
              </time>
              <Link to={`/posts/${post.id}`} className="post-content mt-2 block max-w-prose text-[1.02rem] leading-7 hover:text-[var(--color-accent)] focus-visible:outline-offset-4">
                <PostContent content={post.content} />
              </Link>
              <PostMedia items={post.media} visibility={post.visibility} />
            </article>
          );
        })}
      </div>

      {feed.hasNextPage && (
        <div className="mt-6 text-center">
          <Button variant="ghost" loading={feed.isFetchingNextPage} onClick={() => void feed.fetchNextPage()}>
            Load more
          </Button>
        </div>
      )}
    </div>
  );
}

function FeedSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading feed" aria-busy="true">
      {[0, 1, 2].map((item) => (
        <div key={item} className="border-b border-[var(--color-border)] pb-5">
          <div className="skeleton h-3 w-24" />
          <div className="skeleton mt-4 h-4 w-full" />
          <div className="skeleton mt-2 h-4 w-4/5" />
        </div>
      ))}
    </div>
  );
}
