/** Public post detail backed by the documented post endpoint. */

import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { api } from '../../services/api/api-client';
import { ApiError } from '../../services/api/api-client';
import { formatFullDate } from '../../utils/formatDate';
import { PostMedia } from '../../components/shared/PostMedia';
import { PostContent } from '../../components/shared/PostContent';

export function PostDetailPage() {
  const { postId = '' } = useParams<{ postId: string }>();
  const postQuery = useQuery({
    queryKey: ['public-post', postId],
    queryFn: async ({ signal }) => {
      try {
        return await api.public.post(postId, signal);
      } catch (cause) {
        if (signal.aborted) throw signal.reason;
        if (!(cause instanceof ApiError) || cause.status !== 404) throw cause;
        return api.posts.get(postId, signal);
      }
    },
    enabled: Boolean(postId),
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <Link to="/" className="mb-6 inline-flex min-h-10 items-center text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
        <span aria-hidden="true" className="mr-2">←</span>Back to feed
      </Link>

      {postQuery.isPending && <div className="surface p-6" aria-busy="true"><div className="skeleton h-4 w-24" /><div className="skeleton mt-5 h-5 w-full" /><div className="skeleton mt-2 h-5 w-3/4" /></div>}

      {postQuery.isError && (
        <section className="surface p-6 text-center" role="alert">
          <h1 className="text-lg font-semibold">This post isn’t available</h1>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">It may have been removed or you may be offline.</p>
          <Button className="mt-4" variant="secondary" onClick={() => void postQuery.refetch()}>Try again</Button>
        </section>
      )}

      {postQuery.data && (
        <article className="surface p-5 sm:p-7">
          <p className="font-mono text-xs text-[var(--color-text-muted)]">PUBLIC POST</p>
          <PostContent content={postQuery.data.content} className="post-content mt-4 text-lg leading-8" />
          <div className="mt-6 border-t border-[var(--color-border)] pt-4">
            <time className="font-mono text-xs text-[var(--color-text-muted)]" dateTime={postQuery.data.created_at}>
              {formatFullDate(postQuery.data.created_at)}
            </time>
            <PostMedia items={postQuery.data.media} visibility={postQuery.data.visibility} />
          </div>
        </article>
      )}

      <p className="mt-5 text-sm text-[var(--color-text-muted)]">Replies and reactions aren’t available in the connected API yet.</p>
    </div>
  );
}
