/**
 * Feed Page
 * Main home feed with posts.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { LogoIcon } from '../../components/layout/ApplicationShell';

interface Post {
  id: string;
  content: string;
  author: {
    name: string;
    username: string;
    avatar?: string;
  };
  createdAt: string;
  visibility: 'public' | 'unlisted' | 'private';
  stats: {
    replies: number;
    reactions: number;
    reposts: number;
  };
  media?: Array<{ id: string; blurhash: string; width: number; height: number }>;
}

// Mock data for development
const mockPosts: Post[] = [
  {
    id: '1',
    content: 'Just shipped a new feature for Murmur. The sync engine now handles conflict resolution gracefully. It\'s been a long week but worth it.',
    author: { name: 'Alex Chen', username: 'alexchen' },
    createdAt: '2026-01-15T10:30:00Z',
    visibility: 'public',
    stats: { replies: 12, reactions: 45, reposts: 3 },
  },
  {
    id: '2',
    content: 'Reading "Designing Data-Intensive Applications" again. Every time I find something new. Chapter 5 on replication is particularly relevant to what we\'re building.',
    author: { name: 'Sam Rivera', username: 'samr' },
    createdAt: '2026-01-15T08:15:00Z',
    visibility: 'public',
    stats: { replies: 8, reactions: 23, reposts: 7 },
  },
  {
    id: '3',
    content: 'BUILD LOG: Day 47 of the home lab project. Finally got the Kubernetes cluster running on the Raspberry Pis. Next up: setting up monitoring with Prometheus and Grafana.',
    author: { name: 'Jordan Kim', username: 'jkbuilds' },
    createdAt: '2026-01-14T22:45:00Z',
    visibility: 'public',
    stats: { replies: 15, reactions: 67, reposts: 12 },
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

export function FeedPage() {
  const [activeTab, setActiveTab] = useState<'following' | 'latest'>('following');
  const [posts] = useState<Post[]>(mockPosts);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Page Header */}
      <div className="mb-6">
        <Link to="/" className="flex items-center gap-2 mb-4" aria-label="Murmur Home">
          <LogoIcon className="w-8 h-8" />
          <span className="text-xl font-semibold text-[var(--color-text-primary)]">Murmur</span>
        </Link>

        {/* Feed Tabs */}
        <div className="flex gap-1 bg-[var(--color-surface)] rounded-lg p-1 border border-[var(--color-border)]" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'following'}
            onClick={() => setActiveTab('following')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'following'
                ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-elevated)]'
            }`}
          >
            Following
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'latest'}
            onClick={() => setActiveTab('latest')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'latest'
                ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-elevated)]'
            }`}
          >
            Latest
          </button>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4" role="feed" aria-label="Posts">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

        {posts.length === 0 && (
          <div className="surface py-12 text-center">
            <p className="text-[var(--color-text-muted)]">Nothing here yet. Enjoy the quiet.</p>
          </div>
        )}
      </div>

      {/* Load More */}
      <div className="mt-8 text-center">
        <Button variant="ghost">Load more</Button>
      </div>
    </div>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="surface" aria-label={`Post by ${post.author.name}`}>
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <Link to={`/profile/${post.author.username}`} className="flex-shrink-0">
            <Avatar name={post.author.name} size="md" />
          </Link>
          <div className="flex-1 min-w-0">
            <Link to={`/profile/${post.author.username}`} className="font-medium text-[var(--color-text-primary)] hover:underline">
              {post.author.name}
            </Link>
            <span className="text-[var(--color-text-muted)] ml-1">@{post.author.username}</span>
            <span className="text-[var(--color-text-muted)] ml-1">·</span>
            <time className="text-[var(--color-text-muted)] ml-1" dateTime={post.createdAt}>
              {formatDate(post.createdAt)}
            </time>
            <Badge variant="muted" className="ml-2">{post.visibility}</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="post-content ml-10">
          {post.content}
        </div>

        {/* Media placeholder */}
        {post.media && post.media.length > 0 && (
          <div className="mt-3 ml-10 grid grid-cols-2 gap-2">
            {post.media.map((media) => (
              <div
                key={media.id}
                className="aspect-video bg-[var(--color-border)] rounded-lg relative overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center text-[var(--color-text-muted)] text-xs">
                  Image {media.width}×{media.height}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-1 mt-4 pt-4 border-t border-[var(--color-border)] ml-10">
          <Button variant="ghost" size="sm" className="gap-1.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>{post.stats.replies}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>{post.stats.reactions}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            <span>{post.stats.reposts}</span>
          </Button>
          <Button variant="ghost" size="sm" className="ml-auto gap-1.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </Button>
        </div>
      </div>
    </article>
  );
}