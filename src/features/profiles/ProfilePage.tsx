/**
 * Profile Page
 * User profile with posts, replies, media tabs.
 */

import { useState } from 'react';
import { useParams, Link, NavLink } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../services/auth/auth-service';
import { LogoIcon } from '../../components/layout/ApplicationShell';

interface UserProfile {
  id: string;
  name: string;
  username: string;
  bio: string;
  website?: string;
  location?: string;
  joinedAt: string;
  stats: {
    posts: number;
    following: number;
    followers: number;
  };
  isFollowing: boolean;
  isOwnProfile: boolean;
}

const mockProfile: UserProfile = {
  id: '1',
  name: 'Alex Chen',
  username: 'alexchen',
  bio: 'Software engineer. Building Murmur. Into distributed systems, Rust, and good coffee.',
  website: 'https://alexchen.dev',
  location: 'San Francisco, CA',
  joinedAt: '2026-01-01T00:00:00Z',
  stats: { posts: 142, following: 87, followers: 1234 },
  isFollowing: false,
  isOwnProfile: true,
};

const mockPosts = [
  { id: '1', content: 'Just shipped a new feature...', createdAt: '2026-01-15T10:30:00Z', stats: { replies: 12, reactions: 45 } },
  { id: '2', content: 'Reading "Designing Data-Intensive Applications"...', createdAt: '2026-01-14T22:45:00Z', stats: { replies: 8, reactions: 23 } },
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

function formatJoinedDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'posts' | 'replies' | 'media'>('posts');
  const profile = mockProfile;
  const isOwnProfile = profile.isOwnProfile || user?.email?.split('@')[0] === username;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Profile Header */}
      <div className="surface mb-6">
        <div className="p-6">
          {/* Avatar & Name */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
            <Avatar name={profile.name} size="xl" />
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">{profile.name}</h1>
                {profile.isOwnProfile && (
                  <Badge variant="accent">You</Badge>
                )}
              </div>
              <p className="text-[var(--color-text-secondary)]">@{profile.username}</p>
            </div>
          </div>

          {/* Bio */}
          {profile.bio && (
            <p className="text-[var(--color-text-primary)] mb-4">{profile.bio}</p>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-secondary)] mb-4">
            {profile.website && (
              <Link to={profile.website} target="_blank" rel="noopener noreferrer" className="link flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {profile.website.replace(/^https?:\/\//, '')}
              </Link>
            )}
            {profile.location && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {profile.location}
              </span>
            )}
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Joined {formatJoinedDate(profile.joinedAt)}
            </span>
          </div>

          {/* Stats */}
          <div className="flex gap-6 border-t border-[var(--color-border)] pt-4 mb-4">
            <Link to={`/profile/${profile.username}?tab=posts`} className="hover:text-[var(--color-accent)] transition-colors">
              <span className="font-semibold text-[var(--color-text-primary)]">{profile.stats.posts}</span>
              <span className="text-[var(--color-text-muted)] ml-1">Posts</span>
            </Link>
            <Link to={`/profile/${profile.username}?tab=following`} className="hover:text-[var(--color-accent)] transition-colors">
              <span className="font-semibold text-[var(--color-text-primary)]">{profile.stats.following}</span>
              <span className="text-[var(--color-text-muted)] ml-1">Following</span>
            </Link>
            <Link to={`/profile/${profile.username}?tab=followers`} className="hover:text-[var(--color-accent)] transition-colors">
              <span className="font-semibold text-[var(--color-text-primary)]">{profile.stats.followers}</span>
              <span className="text-[var(--color-text-muted)] ml-1">Followers</span>
            </Link>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            {isOwnProfile ? (
              <>
                <NavLink to="/settings" className="btn btn-primary">Edit profile</NavLink>
                <NavLink to="/compose" className="btn btn-secondary">Compose</NavLink>
              </>
            ) : (
              <Button variant={profile.isFollowing ? 'secondary' : 'primary'}>
                {profile.isFollowing ? 'Following' : 'Follow'}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 border-b border-[var(--color-border)]">
        <nav className="flex gap-1" role="tablist" aria-label="Profile sections">
          {[
            { id: 'posts', label: 'Posts', count: profile.stats.posts },
            { id: 'replies', label: 'Replies', count: 0 },
            { id: 'media', label: 'Media', count: 0 },
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-3 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                  : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:border-[var(--color-border)]'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-2 px-2 py-0.5 text-xs bg-[var(--color-elevated)] rounded-full text-[var(--color-text-muted)]">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div role="tabpanel" aria-label={`${activeTab} content`}>
        {activeTab === 'posts' && (
          <div className="space-y-4">
            {mockPosts.map((post) => (
              <ProfilePostCard key={post.id} post={post} username={profile.username} />
            ))}
            {mockPosts.length === 0 && (
              <div className="surface py-12 text-center">
                <p className="text-[var(--color-text-muted)]">No posts yet.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'replies' && (
          <div className="surface py-12 text-center">
            <p className="text-[var(--color-text-muted)]">No replies yet.</p>
          </div>
        )}

        {activeTab === 'media' && (
          <div className="surface py-12 text-center">
            <p className="text-[var(--color-text-muted)]">No media yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfilePostCard({ post, username }: { post: typeof mockPosts[0]; username: string }) {
  return (
    <article className="surface">
      <div className="p-4">
        <div className="post-content">{post.content}</div>
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
          <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
          <span>·</span>
          <span>{post.stats.replies} replies</span>
          <span>·</span>
          <span>{post.stats.reactions} reactions</span>
        </div>
      </div>
    </article>
  );
}