/**
 * Bookmarks Page
 * Saved posts list.
 */

import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

interface Bookmark {
  id: string;
  post: {
    id: string;
    content: string;
    author: { name: string; username: string };
    createdAt: string;
    stats: { replies: number; reactions: number };
  };
}

const mockBookmarks: Bookmark[] = [
  {
    id: '1',
    post: {
      id: '1',
      content: 'Just shipped a new feature for Murmur. The sync engine now handles conflict resolution gracefully.',
      author: { name: 'Alex Chen', username: 'alexchen' },
      createdAt: '2026-01-15T10:30:00Z',
      stats: { replies: 12, reactions: 45 },
    },
  },
  {
    id: '2',
    post: {
      id: '2',
      content: 'Reading "Designing Data-Intensive Applications" again. Every time I find something new.',
      author: { name: 'Sam Rivera', username: 'samr' },
      createdAt: '2026-01-14T22:45:00Z',
      stats: { replies: 8, reactions: 23 },
    },
  },
];

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function BookmarksPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-6">Bookmarks</h1>

      {mockBookmarks.length > 0 ? (
        <div className="space-y-4" role="list" aria-label="Bookmarked posts">
          {mockBookmarks.map((bookmark) => (
            <article key={bookmark.id} className="surface" role="listitem">
              <div className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <Link to={`/profile/${bookmark.post.author.username}`}>
                    <Avatar name={bookmark.post.author.name} size="md" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/profile/${bookmark.post.author.username}`} className="font-medium text-[var(--color-text-primary)] hover:underline">
                      {bookmark.post.author.name}
                    </Link>
                    <span className="text-[var(--color-text-muted)] ml-1">@{bookmark.post.author.username}</span>
                    <span className="text-[var(--color-text-muted)] ml-1">·</span>
                    <time className="text-[var(--color-text-muted)] ml-1" dateTime={bookmark.post.createdAt}>
                      {formatDate(bookmark.post.createdAt)}
                    </time>
                  </div>
                  <Button variant="ghost" size="sm" aria-label="Remove bookmark">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </Button>
                </div>

                <Link to={`/posts/${bookmark.post.id}`} className="post-content block hover:text-[var(--color-accent)]">
                  {bookmark.post.content}
                </Link>

                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
                  <Link to={`/posts/${bookmark.post.id}`} className="flex items-center gap-1 hover:text-[var(--color-text-primary)]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>{bookmark.post.stats.replies}</span>
                  </Link>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>{bookmark.post.stats.reactions}</span>
                  </span>
                  <Link to={`/posts/${bookmark.post.id}`} className="ml-auto text-[var(--color-accent)] hover:underline text-sm">
                    Open
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="surface py-12 text-center">
          <svg className="w-12 h-12 mx-auto text-[var(--color-text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <p className="text-[var(--color-text-secondary)] text-lg">Nothing saved for later</p>
          <p className="text-[var(--color-text-muted)] mt-1">Bookmark posts to find them here.</p>
        </div>
      )}
    </div>
  );
}