/**
 * Compose Page
 * Post creation interface.
 */

import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '../../components/feedback/Toaster';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Textarea';
import { Avatar } from '../../components/ui/Avatar';
import { useAuthStore } from '../../services/auth/auth-service';
import { api } from '../../services/api/api-client';
import { uploadMediaFile } from '../../services/api/media-service';
import type { UUID } from '../../types/api';

interface Attachment {
  id: UUID;
  name: string;
  previewUrl: string;
}

export function ComposePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const previewUrls = useRef(new Set<string>());
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.current.clear();
    };
  }, []);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (files.length === 0) return;

    setIsUploading(true);
    for (const file of files) {
      try {
        const id = await uploadMediaFile(file);
        if (!mounted.current) {
          await api.media.delete(id).catch(() => undefined);
          continue;
        }
        const previewUrl = URL.createObjectURL(file);
        previewUrls.current.add(previewUrl);
        setAttachments((current) => [...current, { id, name: file.name, previewUrl }]);
      } catch (cause) {
        if (mounted.current) error(cause instanceof Error ? cause.message : `Could not upload ${file.name}.`);
      }
    }
    if (mounted.current) setIsUploading(false);
  };

  const removeAttachment = async (attachment: Attachment) => {
    try {
      await api.media.delete(attachment.id);
      URL.revokeObjectURL(attachment.previewUrl);
      previewUrls.current.delete(attachment.previewUrl);
      setAttachments((current) => current.filter((item) => item.id !== attachment.id));
    } catch (cause) {
      error(cause instanceof Error ? cause.message : 'Could not remove this attachment.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const mediaIds: UUID[] = attachments.map((attachment) => attachment.id);
      await api.posts.create({ content: content.trim(), visibility: 'public', ...(mediaIds.length > 0 ? { media_ids: mediaIds } : {}) });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['public-feed'] }),
        queryClient.invalidateQueries({ queryKey: ['own-posts'] }),
      ]);
      success('Post published!');
      attachments.forEach((attachment) => {
        URL.revokeObjectURL(attachment.previewUrl);
        previewUrls.current.delete(attachment.previewUrl);
      });
      setAttachments([]);
      setContent('');
      navigate('/');
    } catch {
      error('Failed to publish post');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = async () => {
    if ((content.trim() || attachments.length > 0) && !confirm('Discard this post and its attachments?')) return;
    for (const attachment of attachments) {
      try {
        await api.media.delete(attachment.id);
      } catch {
        error(`Could not remove uploaded image ${attachment.name}.`);
      }
      URL.revokeObjectURL(attachment.previewUrl);
      previewUrls.current.delete(attachment.previewUrl);
    }
    setAttachments([]);
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Composer Card */}
      <div className="surface p-4">
        <h1 className="mb-4 text-xl font-semibold text-[var(--color-text-primary)]">Write a post</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-3">
            <Avatar name={user?.email || 'User'} size="md" />
            <div className="flex-1">
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your mind?"
                rows={6}
                className="min-h-[120px] resize-none"
                disabled={isSubmitting || isUploading}
              />
            </div>
          </div>

          {attachments.length > 0 && (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Attached images">
              {attachments.map((attachment) => (
                <li key={attachment.id} className="relative overflow-hidden rounded-lg border border-[var(--color-border)]">
                  <img src={attachment.previewUrl} alt={attachment.name} className="aspect-video w-full object-cover" />
                  <button type="button" className="absolute right-2 top-2 rounded-full bg-black/75 px-2 py-1 text-xs text-white" onClick={() => void removeAttachment(attachment)} aria-label={`Remove ${attachment.name}`}>Remove</button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-2 pt-2 border-t border-[var(--color-border)]">
            <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(event) => void handleFileChange(event)} disabled={isSubmitting || isUploading} />
            <Button type="button" variant="ghost" size="sm" onClick={() => fileInput.current?.click()} disabled={isSubmitting || isUploading}>
              {isUploading ? 'Uploading…' : 'Add images'}
            </Button>
            <div className="flex-1" />
            <span className="text-sm text-[var(--color-text-muted)]">Public · Anyone can see this</span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--color-border)]">
            <Button type="button" variant="secondary" onClick={handleCancel} disabled={isSubmitting || isUploading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={isSubmitting} disabled={!content.trim() || isUploading}>
              Post
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
