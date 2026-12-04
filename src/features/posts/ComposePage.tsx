/**
 * Compose Page
 * Post creation interface.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../components/feedback/Toaster';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Textarea';
import { Avatar } from '../../components/ui/Avatar';
import { useAuthStore } from '../../services/auth/auth-service';

const MAX_CHARS = 2000;

export function ComposePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      // TODO: Call API to create post
      await new Promise((resolve) => setTimeout(resolve, 500));
      success('Post published!');
      setContent('');
      navigate('/');
    } catch {
      error('Failed to publish post');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (content.trim()) {
      if (confirm('Discard this post?')) {
        navigate('/');
      }
    } else {
      navigate('/');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Composer Card */}
      <div className="surface p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-3">
            <Avatar name={user?.email || 'User'} size="md" />
            <div className="flex-1">
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your mind?"
                maxLength={MAX_CHARS}
                showCharacterCount
                rows={6}
                className="min-h-[120px] resize-none"
                disabled={isSubmitting}
              />
            </div>
          </div>

          {/* Media attachments placeholder */}
          <div className="flex items-center gap-2 pt-2 border-t border-[var(--color-border)]">
            <Button type="button" variant="ghost" size="sm" disabled>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Media</span>
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <span>Link</span>
            </Button>
            <div className="flex-1" />
            <span className="text-sm text-[var(--color-text-muted)]">Public · Anyone can see this</span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--color-border)]">
            <Button type="button" variant="secondary" onClick={handleCancel} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={isSubmitting} disabled={!content.trim()}>
              Post
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}