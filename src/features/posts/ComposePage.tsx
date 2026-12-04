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
import { GiphyPicker } from '../../components/shared/GiphyPicker';
import { useAuthStore } from '../../services/auth/auth-service';
import { api } from '../../services/api/api-client';
import { uploadMediaFile } from '../../services/api/media-service';
import type { UUID } from '../../types/api';
import type { GiphyGif } from '../../services/api/giphy-service';

interface MediaAttachment {
  type: 'media';
  id: UUID;
  name: string;
  previewUrl: string;
}

interface GiphyAttachment {
  type: 'giphy';
  gif: GiphyGif;
}

type AnyAttachment = MediaAttachment | GiphyAttachment;

function isMediaAttachment(a: AnyAttachment): a is MediaAttachment {
  return a.type === 'media';
}

function isGiphyAttachment(a: AnyAttachment): a is GiphyAttachment {
  return a.type === 'giphy';
}

export function ComposePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [attachments, setAttachments] = useState<AnyAttachment[]>([]);
  const [showGiphyPicker, setShowGiphyPicker] = useState(false);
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
        setAttachments((current) => [...current, { type: 'media', id, name: file.name, previewUrl }]);
      } catch (cause) {
        if (mounted.current) error(cause instanceof Error ? cause.message : `Could not upload ${file.name}.`);
      }
    }
    if (mounted.current) setIsUploading(false);
  };

  const handleGiphySelect = (gif: GiphyGif) => {
    setAttachments((current) => current.some((item) => isGiphyAttachment(item) && item.gif.id === gif.id)
      ? current
      : [...current, { type: 'giphy', gif }]);
  };

  const removeAttachment = async (attachment: AnyAttachment) => {
    if (isGiphyAttachment(attachment)) {
      setAttachments((current) => current.filter((item) => item !== attachment));
      return;
    }
    try {
      await api.media.delete(attachment.id);
      URL.revokeObjectURL(attachment.previewUrl);
      previewUrls.current.delete(attachment.previewUrl);
      setAttachments((current) => current.filter((item) => isMediaAttachment(item) && item.id !== attachment.id));
    } catch (cause) {
      error(cause instanceof Error ? cause.message : 'Could not remove this attachment.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const mediaIds: UUID[] = attachments.filter(isMediaAttachment).map((attachment) => attachment.id);

      // The API accepts uploaded media IDs, so preserve GIPHY embeds as a
      // recognizable URL in the post body and render them in PostContent.
      const giphyGifs = attachments.filter(isGiphyAttachment);
      let finalContent = content.trim();
      if (giphyGifs.length > 0) {
        const giphyUrls = giphyGifs.map((a) => `https://giphy.com/embed/${encodeURIComponent(a.gif.id)}`).join('\n');
        finalContent = `${finalContent}\n\n${giphyUrls}`.trim();
      }

      await api.posts.create({ content: finalContent, visibility: 'public', ...(mediaIds.length > 0 ? { media_ids: mediaIds } : {}) });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['public-feed'] }),
        queryClient.invalidateQueries({ queryKey: ['own-posts'] }),
      ]);
      success('Post published!');
      attachments.forEach((attachment) => {
        if (isMediaAttachment(attachment)) {
          URL.revokeObjectURL(attachment.previewUrl);
          previewUrls.current.delete(attachment.previewUrl);
        }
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
      if (isMediaAttachment(attachment)) {
        try {
          await api.media.delete(attachment.id);
        } catch {
          error(`Could not remove uploaded image ${attachment.name}.`);
        }
        URL.revokeObjectURL(attachment.previewUrl);
        previewUrls.current.delete(attachment.previewUrl);
      }
    }
    setAttachments([]);
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-8">
      <section className="surface overflow-hidden">
        <header className="border-b border-[var(--color-border)] px-5 py-4 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)]">Share something thoughtful</p>
          <h1 className="mt-1 text-xl font-semibold text-[var(--color-text-primary)]">Write a post</h1>
        </header>
        <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6">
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
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Attached media">
              {attachments.map((attachment, index) => (
                <li key={isGiphyAttachment(attachment) ? `giphy-${attachment.gif.id}` : attachment.id} className="group relative aspect-video overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-elevated)]">
                  {isGiphyAttachment(attachment) ? (
                    <img
                      src={`https://media.giphy.com/media/${attachment.gif.id}/giphy.gif`}
                      alt={attachment.gif.title || 'GIF'}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img src={attachment.previewUrl} alt={attachment.name} className="h-full w-full object-cover" />
                  )}
                  <button
                    type="button"
                    className="absolute right-2 top-2 rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium text-white opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                    onClick={() => void removeAttachment(attachment)}
                    aria-label={isGiphyAttachment(attachment) ? `Remove GIF ${index + 1}` : `Remove ${attachment.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-4">
            <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(event) => void handleFileChange(event)} disabled={isSubmitting || isUploading} />
            <Button type="button" variant="ghost" size="sm" onClick={() => fileInput.current?.click()} disabled={isSubmitting || isUploading}>
              {isUploading ? 'Uploading…' : 'Add images'}
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => setShowGiphyPicker(true)} disabled={isSubmitting || isUploading}>
              <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
              <span>GIF</span>
            </Button>
            <div className="flex-1" />
            <span className="text-sm text-[var(--color-text-muted)]">Public · Anyone can see this</span>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[var(--color-border)] pt-4">
            <Button type="button" variant="secondary" onClick={handleCancel} disabled={isSubmitting || isUploading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={isSubmitting} disabled={!content.trim() || isUploading}>
              Post
            </Button>
          </div>
        </form>
      </section>

      {showGiphyPicker && (
        <GiphyPicker onSelect={handleGiphySelect} onClose={() => setShowGiphyPicker(false)} />
      )}
    </div>
  );
}
