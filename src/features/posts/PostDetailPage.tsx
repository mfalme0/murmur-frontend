/**
 * Post Detail Page
 * Single post view with replies.
 */

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Textarea';
import { useAuthStore } from '../../services/auth/auth-service';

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

const mockPost: Post = {
  id: '1',
  content: 'Just shipped a new feature for Murmur. The sync engine now handles conflict resolution gracefully. It\'s been a long week but worth it.',
  author: { name: 'Alex Chen', username: 'alexchen' },
  createdAt: '2026-01-15T10:30:00Z',
  visibility: 'public',
  stats: { replies: 12, reactions: 45, reposts: 3 },
};

const mockReplies = [
  {
    id: 'r1',
    content: 'Congrats! Conflict resolution is hard. What approach did you go with?',
    author: { name: 'Sam Rivera', username: 'samr' },
    createdAt: '2026-01-15T11:00:00Z',
  },
  {
    id: 'r2',
    content: 'This is exactly what I needed for my project. Any docs yet?',
    author: { name: 'Jordan Kim', username: 'jkbuilds' },
    createdAt: '2026-01-15T11:30:00Z',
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

export function PostDetailPage() {
  const { postId } = useParams<{ postId: string }>();
  const { user } = useAuthStore();
  const [replyContent, setReplyContent] = useState('');

  const post = mockPost;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Back Link */}
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] mb-4">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to feed
      </Link>

      {/* Main Post */}
      <article className="surface mb-6">
        <div className="p-4">
          <div className="flex items-start gap-3 mb-3">
            <Link to={`/profile/${post.author.username}`}>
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

          <div className="post-content ml-10">{post.content}</div>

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

      {/* Replies */}
      <section aria-labelledby="replies-heading">
        <h2 id="replies-heading" className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
          Replies ({post.stats.replies})
        </h2>

        {/* Reply Composer */}
        {user && (
          <div className="surface p-4 mb-6">
            <form className="flex gap-3">
              <Avatar name={user.email} size="sm" />
              <div className="flex-1">
                <Textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Post your reply..."
                  rows={3}
                  className="min-h-[80px] resize-none"
                />
                <div className="flex justify-end mt-2">
                  <Button type="submit" variant="primary" size="sm" disabled={!replyContent.trim()}>
                    Reply
                  </Button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Reply List */}
        <div className="space-y-4" role="list" aria-label="Replies">
          {mockReplies.map((reply) => (
            <article key={reply.id} className="surface" role="listitem">
              <div className="p-4">
                <div className="flex items-start gap-3 mb-2">
                  <Link to={`/profile/${reply.author.username}`}>
                    <Avatar name={reply.author.name} size="sm" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/profile/${reply.author.username}`} className="font-medium text-[var(--color-text-primary)] hover:underline">
                      {reply.author.name}
                    </Link>
                    <span className="text-[var(--color-text-muted)] ml-1">@{reply.author.username}</span>
                    <span className="text-[var(--color-text-muted)] ml-1">·</span>
                    <time className="text-[var(--color-text-muted)] ml-1" dateTime={reply.createdAt}>
                      {formatDate(reply.createdAt)}
                    </time>
                  </div>
                </div>
                <div className="post-content ml-8">{reply.content}</div>
              </div>
            </article>
          ))}

          {mockReplies.length === 0 && (
            <div className="surface py-8 text-center">
              <p className="text-[var(--color-text-muted)]">No replies yet. Be the first to respond.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}