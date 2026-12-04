import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api, buildUrl } from '../../services/api/api-client';
import type { MediaObject, Visibility } from '../../types/api';

export function PostMedia({ items, visibility }: { items: MediaObject[]; visibility: Visibility }) {
  if (items.length === 0) return null;

  return (
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Post attachments">
      {items.map((item, index) => <MediaImage key={item.id} item={item} index={index} visibility={visibility} />)}
    </div>
  );
}

function MediaImage({ item, index, visibility }: { item: MediaObject; index: number; visibility: Visibility }) {
  const [failed, setFailed] = useState(false);
  const signedUrl = useQuery({
    queryKey: ['media-url', item.id],
    queryFn: () => api.media.signedUrl(item.id),
    enabled: visibility !== 'public',
    staleTime: 30 * 60 * 1000,
  });
  const publicUrl = buildUrl(`/public/media/${encodeURIComponent(item.id)}/content`);
  const src = visibility === 'public' ? publicUrl : signedUrl.data?.url;

  if (failed || signedUrl.isError) return <div className="surface flex aspect-video items-center justify-center rounded-lg text-sm text-[var(--color-text-muted)]" role="img" aria-label={`Image attachment ${index + 1} unavailable`}>Image unavailable</div>;
  if (!src) return <div className="skeleton aspect-video rounded-lg" aria-label="Loading image attachment" aria-busy="true" />;

  return (
    <img
      src={src}
      alt={`Attached image ${index + 1}, ${item.width} by ${item.height} pixels`}
      width={item.width}
      height={item.height}
      loading="lazy"
      decoding="async"
      className="aspect-video w-full rounded-lg border border-[var(--color-border)] object-cover"
      onError={() => setFailed(true)}
    />
  );
}
