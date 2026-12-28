import defaultMdxComponents from 'fumadocs-ui/mdx';
import { YouTubeEmbed, VideoGrid } from '@/components/youtube-embed';
import { LivePreviewCard, ResourceCard, ResourceGrid } from '@/components/live-preview';
import { MetricStrip } from '@/components/metric-strip';
import { MediaPreview } from '@/components/media-preview';
import { LocalVideo, LocalVideoGrid } from '@/components/local-video';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    YouTubeEmbed,
    VideoGrid,
    LivePreviewCard,
    ResourceCard,
    ResourceGrid,
    MetricStrip,
    MediaPreview,
    LocalVideo,
    LocalVideoGrid,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
