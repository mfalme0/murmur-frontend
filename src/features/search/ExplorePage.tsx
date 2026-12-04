/** Search public posts using the documented public search endpoint. */

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../../services/api/api-client';
import { Button } from '../../components/ui/Button';
import { formatRelativeTime } from '../../utils/formatDate';
import { PostMedia } from '../../components/shared/PostMedia';

export function ExplorePage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const search = useQuery({
    queryKey: ['public-search', debouncedQuery],
    queryFn: ({ signal }) => api.public.search({ q: debouncedQuery, limit: 20 }, signal),
    enabled: debouncedQuery.length > 0,
  });

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <header className="mb-6">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">Find a thought</p>
        <h1 className="mt-1 text-2xl font-semibold text-[var(--color-text-primary)]">Explore</h1>
      </header>

      <label htmlFor="post-search" className="sr-only">Search public posts</label>
      <div className="flex gap-2">
        <input
          id="post-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search public posts"
          className="input"
          autoComplete="off"
        />
        {query && <Button variant="ghost" onClick={() => setQuery('')}>Clear</Button>}
      </div>

      {!query.trim() && <p className="mt-5 text-sm text-[var(--color-text-muted)]">Search works across public post text.</p>}
      {search.isFetching && <p className="mt-5 text-sm text-[var(--color-text-secondary)]" role="status">Searching…</p>}
      {search.isError && (
        <div className="surface mt-5 p-5" role="alert">
          <p className="text-[var(--color-text-primary)]">Search could not be completed.</p>
          <Button className="mt-3" variant="secondary" onClick={() => void search.refetch()}>Try again</Button>
        </div>
      )}
      {search.data && search.data.items.length === 0 && !search.isFetching && (
        <div className="surface mt-5 py-10 text-center text-[var(--color-text-secondary)]">Nothing found. Try another search.</div>
      )}
      {search.data && search.data.items.length > 0 && (
        <div className="mt-5 divide-y divide-[var(--color-border)]" aria-label="Search results">
          {search.data.items.map((post) => (
            <article key={post.id} className="py-5 first:pt-0">
              <time dateTime={post.created_at} className="font-mono text-xs text-[var(--color-text-muted)]">{formatRelativeTime(post.created_at)}</time>
              <Link to={`/posts/${post.id}`} className="post-content mt-2 block leading-7 hover:text-[var(--color-accent)]">{post.content}</Link>
              <PostMedia items={post.media} visibility={post.visibility} />
            </article>
          ))}
        </div>
      )}
      <p className="mt-8 text-xs text-[var(--color-text-muted)]">People and topic search are not provided by the current API.</p>
    </main>
  );
}
