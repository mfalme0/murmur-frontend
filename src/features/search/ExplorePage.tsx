/**
 * Explore Page
 * Search and discovery interface.
 */

import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';

interface SearchResult {
  id: string;
  type: 'user' | 'post';
  content?: string;
  author?: { name: string; username: string };
  createdAt?: string;
}

const mockUsers = [
  { id: '1', name: 'Alex Chen', username: 'alexchen', bio: 'Software engineer. Building Murmur.' },
  { id: '2', name: 'Sam Rivera', username: 'samr', bio: 'Distributed systems enthusiast.' },
  { id: '3', name: 'Jordan Kim', username: 'jkbuilds', bio: 'Home lab builder. Rust advocate.' },
];

const mockPosts = [
  { id: '1', content: 'Just shipped a new feature for Murmur...', author: { name: 'Alex Chen', username: 'alexchen' }, createdAt: '2026-01-15T10:30:00Z' },
  { id: '2', content: 'Reading "Designing Data-Intensive Applications"...', author: { name: 'Sam Rivera', username: 'samr' }, createdAt: '2026-01-14T22:45:00Z' },
];

export function ExplorePage() {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'people' | 'posts' | 'topics'>('people');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsSearching(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSearching(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people, posts, topics..."
            className="input pl-12 py-3 text-lg"
            aria-label="Search"
            disabled={isSearching}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              aria-label="Clear search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </form>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-[var(--color-border)]" role="tablist">
        {['people', 'posts', 'topics'].map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab as typeof activeTab)}
            className={`px-4 py-3 border-b-2 font-medium text-sm transition-colors ${
              activeTab === tab
                ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:border-[var(--color-border)]'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Results */}
      <div role="tabpanel" aria-label={`${activeTab} results`}>
        {activeTab === 'people' && (
          <div className="space-y-3">
            {mockUsers.map((user) => (
              <div key={user.id} className="surface p-4 flex items-center gap-4">
                <Avatar name={user.name} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--color-text-primary)] truncate">{user.name}</p>
                  <p className="text-[var(--color-text-muted)] truncate">@{user.username}</p>
                  <p className="text-sm text-[var(--color-text-secondary)] truncate mt-1">{user.bio}</p>
                </div>
                <Button variant="ghost" size="sm">Follow</Button>
              </div>
            ))}
            {mockUsers.length === 0 && (
              <div className="surface py-12 text-center">
                <p className="text-[var(--color-text-muted)]">No people found.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="space-y-4">
            {mockPosts.map((post) => (
              <div key={post.id} className="surface p-4">
                <div className="flex items-start gap-3 mb-2">
                  <Avatar name={post.author.name} size="sm" />
                  <div>
                    <p className="font-medium text-[var(--color-text-primary)]">{post.author.name}</p>
                    <p className="text-[var(--color-text-muted)] text-sm">@{post.author.username} · {formatDate(post.createdAt)}</p>
                  </div>
                </div>
                <p className="post-content ml-8">{post.content}</p>
              </div>
            ))}
            {mockPosts.length === 0 && (
              <div className="surface py-12 text-center">
                <p className="text-[var(--color-text-muted)]">No posts found.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'topics' && (
          <div className="surface py-12 text-center">
            <p className="text-[var(--color-text-muted)]">Topic search coming soon.</p>
          </div>
        )}
      </div>

      {/* Trending placeholder */}
      <section className="mt-12" aria-labelledby="trending-heading">
        <h2 id="trending-heading" className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
          Trending topics
        </h2>
        <div className="surface p-4">
          <div className="flex flex-wrap gap-2">
            {['#rust', '#distributed-systems', '#home-lab', '#typescript', '#opensource', '#build-logs'].map((topic) => (
              <Badge key={topic} variant="accent" className="cursor-pointer hover:opacity-80">
                {topic}
              </Badge>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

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