'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Eye,
  EyeOff,
  GitBranch,
  Database,
  FileText,
  Globe,
  Lock,
  BookOpen,
  Box,
} from 'lucide-react';

interface LivePreviewCardProps {
  title: string;
  url: string;
  embedUrl?: string;
  kind?: string;
  description: string;
  embeddable?: boolean;
  defaultOpen?: boolean;
  height?: number;
}

export function LivePreviewCard({
  title,
  url,
  embedUrl,
  kind = 'Live App',
  description,
  embeddable = true,
  defaultOpen = false,
  height = 480,
}: LivePreviewCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const host = (() => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  })();

  return (
    <div className="not-prose my-4 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-fd-primary/30 bg-fd-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-fd-primary">
              <Box className="size-3" />
              {kind}
            </span>
            <span className="font-mono text-xs text-fd-muted-foreground">{host}</span>
          </div>
          <div className="mt-1.5 text-base font-semibold text-fd-foreground">{title}</div>
          <p className="mt-1 text-sm text-fd-muted-foreground leading-relaxed">{description}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {embeddable && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-fd-border bg-fd-secondary px-3 py-1.5 font-mono text-xs font-medium text-fd-foreground transition-colors hover:border-fd-primary/50 hover:text-fd-primary"
            >
              {open ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              {open ? 'Hide preview' : 'Interactive preview'}
            </button>
          )}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-fd-primary/40 bg-fd-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-fd-primary transition-colors hover:bg-fd-primary hover:text-fd-primary-foreground"
          >
            Open
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>

      {embeddable && open && (
        <div className="border-t border-fd-border bg-black/40">
          <iframe
            src={embedUrl || url}
            title={title}
            className="w-full bg-fd-background"
            style={{ height }}
            loading="lazy"
            allow="fullscreen; xr-spatial-tracking"
          />
          <div className="flex items-center justify-between border-t border-fd-border bg-fd-muted/60 px-4 py-1.5 font-mono text-[11px] text-fd-muted-foreground">
            <span>Embedded interactive view — if blocked by browser security headers, open directly.</span>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fd-primary hover:underline"
            >
              Full screen ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

type ResourceType = 'github' | 'huggingface' | 'paper' | 'docs' | 'web' | 'private';

interface ResourceCardProps {
  title: string;
  href: string;
  description: string;
  type?: ResourceType;
  badge?: string;
}

const iconMap: Record<ResourceType, typeof GitBranch> = {
  github: GitBranch,
  huggingface: Database,
  paper: FileText,
  docs: BookOpen,
  web: Globe,
  private: Lock,
};

export function ResourceCard({
  title,
  href,
  description,
  type = 'web',
  badge,
}: ResourceCardProps) {
  const Icon = iconMap[type];
  const isInternal = href.startsWith('/');

  const content = (
    <>
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-base font-medium text-fd-foreground group-hover:text-fd-primary">
            <Icon className="size-4 shrink-0 text-fd-muted-foreground group-hover:text-fd-primary" />
            <span className="truncate">{title}</span>
          </div>
          {isInternal ? (
            <ArrowRight className="size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary" />
          ) : (
            <ExternalLink className="size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fd-primary" />
          )}
        </div>
        <p className="mt-1.5 text-sm text-fd-muted-foreground leading-relaxed">{description}</p>
      </div>

      {badge && (
        <div className="mt-2.5">
          <span
            className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              type === 'private'
                ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                : 'border-fd-border bg-fd-secondary text-fd-muted-foreground'
            }`}
          >
            {badge}
          </span>
        </div>
      )}
    </>
  );

  const className =
    'not-prose group flex flex-col justify-between rounded-xl border border-fd-border bg-fd-card p-3.5 transition-colors hover:border-fd-primary/45 hover:bg-fd-accent/40';

  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  );
}

export function ResourceGrid({ children }: { children: React.ReactNode }) {
  return <div className="not-prose my-4 grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>;
}
