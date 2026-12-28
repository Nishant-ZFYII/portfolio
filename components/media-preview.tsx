interface MediaPreviewProps {
  src: string;
  alt: string;
  caption?: string;
}

export function MediaPreview({ src, alt, caption }: MediaPreviewProps) {
  return (
    <figure className="not-prose my-5 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <img src={src} alt={alt} loading="lazy" className="w-full h-auto block bg-black/30" />
      {caption && (
        <figcaption className="border-t border-fd-border px-3.5 py-2 font-mono text-xs text-fd-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
