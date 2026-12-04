/** Renders plain post text and GIPHY embed markers stored in the post body. */

const giphyEmbedPattern = /https:\/\/giphy\.com\/embed\/([A-Za-z0-9_-]+)/g;

export function PostContent({ content, className = '' }: { content: string; className?: string }) {
  const gifIds = Array.from(content.matchAll(giphyEmbedPattern), (match) => match[1]);
  const text = content.replace(giphyEmbedPattern, '').replace(/\n{3,}/g, '\n\n').trim();

  return (
    <div className={className}>
      {text && <p className="whitespace-pre-wrap">{text}</p>}
      {gifIds.map((id, index) => (
        <img key={`${id}-${index}`} src={`https://media.giphy.com/media/${encodeURIComponent(id)}/giphy.gif`} alt="GIF" loading="lazy" decoding="async" className="mt-3 max-h-[28rem] w-auto max-w-full rounded-xl border border-[var(--color-border)] object-contain" onError={(event) => { event.currentTarget.hidden = true; }} />
      ))}
    </div>
  );
}
