/**
 * Notifications Page
 * Notification list with read/unread states.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

interface Notification {
  id: string;
  type: 'reply' | 'mention' | 'reaction' | 'follow' | 'repost';
  actor: { name: string; username: string };
  post?: { id: string; content: string };
  createdAt: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'reply',
    actor: { name: 'Sam Rivera', username: 'samr' },
    post: { id: '1', content: 'Just shipped a new feature...' },
    createdAt: '2026-01-15T11:00:00Z',
    read: false,
  },
  {
    id: '2',
    type: 'reaction',
    actor: { name: 'Jordan Kim', username: 'jkbuilds' },
    post: { id: '1', content: 'Just shipped a new feature...' },
    createdAt: '2026-01-15T10:45:00Z',
    read: false,
  },
  {
    id: '3',
    type: 'follow',
    actor: { name: 'Taylor Swift', username: 'taylorswift' },
    createdAt: '2026-01-15T09:30:00Z',
    read: true,
  },
  {
    id: '4',
    type: 'mention',
    actor: { name: 'Alex Chen', username: 'alexchen' },
    post: { id: '5', content: 'Hey @samr, check this out...' },
    createdAt: '2026-01-14T20:15:00Z',
    read: true,
  },
];

const typeLabels = {
  reply: 'replied to your post',
  mention: 'mentioned you',
  reaction: 'reacted to your post',
  follow: 'started following you',
  repost: 'reposted your post',
};

const typeIcons = {
  reply: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  mention: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
    </svg>
  ),
  reaction: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  follow: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    </svg>
  ),
  repost: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  ),
};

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

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = filter === 'unread'
    ? notifications.filter((n) => !n.read)
    : notifications;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">Notifications</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              {unreadCount} unread
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setFilter(filter === 'all' ? 'unread' : 'all')}>
            {filter === 'all' ? 'Unread only' : 'All'}
          </Button>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Mark all read
            </Button>
          )}
        </div>
      </div>

      {/* Notification List */}
      {filteredNotifications.length > 0 ? (
        <div className="space-y-3" role="list" aria-label="Notifications">
          {filteredNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onRead={() => markAsRead(notification.id)}
            />
          ))}
        </div>
      ) : (
        <div className="surface py-12 text-center">
          <svg className="w-12 h-12 mx-auto text-[var(--color-text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <p className="text-[var(--color-text-secondary)] text-lg">You're all caught up</p>
          <p className="text-[var(--color-text-muted)] mt-1">No new notifications right now.</p>
        </div>
      )}
    </div>
  );
}

function NotificationItem({ notification, onRead }: { notification: Notification; onRead: () => void }) {
  return (
    <article
      className={`surface p-4 flex items-start gap-3 ${!notification.read ? 'bg-[var(--color-accent-muted)]/20' : ''}`}
      role="listitem"
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)]">
        {typeIcons[notification.type]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2">
          <Link to={`/profile/${notification.actor.username}`} className="font-medium text-[var(--color-text-primary)] hover:underline">
            {notification.actor.name}
          </Link>
          <span className="text-[var(--color-text-secondary)]">{typeLabels[notification.type]}</span>
          {!notification.read && (
            <Badge variant="accent" size="sm">New</Badge>
          )}
        </div>
        {notification.post && (
          <Link to={`/posts/${notification.post.id}`} className="block mt-1 post-content text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
            {notification.post.content}
          </Link>
        )}
        <div className="flex items-center gap-3 mt-2">
          <time className="text-xs text-[var(--color-text-muted)]" dateTime={notification.createdAt}>
            {formatDate(notification.createdAt)}
          </time>
          {!notification.read && (
            <Button variant="ghost" size="sm" onClick={onRead}>
              Mark read
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}