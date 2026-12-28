import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { siteConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-[15px]">
          <span className="inline-flex size-6 items-center justify-center rounded-md border border-fd-border bg-fd-secondary font-mono text-[11px] font-semibold text-fd-primary">
            NP
          </span>
          <span>Nishant Pushparaju</span>
        </span>
      ),
      transparentMode: 'top',
    },
    links: [
      { text: 'ASAS Labs', url: '/work/asas-labs' },
      { text: 'Papers', url: '/work/papers' },
      { text: 'Cloud HPC', url: '/work/hpc' },
      { text: 'Systems', url: '/work/systems' },
      { text: 'Timeline', url: '/work/timeline' },
    ],
    githubUrl: siteConfig.github,
  };
}
