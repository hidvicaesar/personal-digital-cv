import {
  Activity,
  Cloud,
  Code2,
  Container,
  Cpu,
  GitBranch,
  Layers,
  Network,
  Server,
  Terminal,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { techMarqueeRowOne, techMarqueeRowTwo } from '../data/cvData';
import type { TechMarqueeItem } from '../types/cv';

const iconMap: Record<string, LucideIcon> = {
  Cisco: Network,
  Linux: Terminal,
  Docker: Container,
  Wireshark: Wifi,
  Grafana: Activity,
  Ubuntu: Server,
  VMware: Layers,
  Python: Code2,
  React: Cpu,
  TypeScript: Code2,
  Go: Zap,
  FastAPI: Zap,
  'Tailwind CSS': Layers,
  Git: GitBranch,
  'Google Cloud': Cloud,
};

function MarqueeCard({ item }: { item: TechMarqueeItem }) {
  const Icon = iconMap[item.name] ?? Cpu;

  return (
    <div className="group flex shrink-0 items-center gap-3.5 rounded-2xl border border-mist/10 bg-ink-soft/90 px-5 py-3.5 transition-colors duration-300 hover:border-ember/45 hover:bg-[#19191d]">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-mist/10 bg-ink text-ember transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-5 w-5" />
      </span>
      <div className="pr-2">
        <p className="text-base font-bold leading-tight tracking-wide text-paper">
          {item.name}
        </p>
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/50">
          {item.category}
        </p>
      </div>
    </div>
  );
}

export function TechMarquee() {
  // Duplicate twice per half (4x total) so each 50% segment exceeds 1440px/ultrawide screens seamlessly
  const rowOneHalf = [...techMarqueeRowOne, ...techMarqueeRowOne];
  const rowTwoHalf = [...techMarqueeRowTwo, ...techMarqueeRowTwo];

  return (
    <section
      aria-label="Technology and Telecom Stack"
      className="relative bg-transparent py-10 sm:py-14"
    >
      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
          Core Ecosystem &amp; Tooling
        </span>
        <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-mist/45 sm:inline">
          Networking · Infrastructure · Cloud · Software
        </span>
      </div>

      <div className="edge-fade space-y-4 overflow-hidden">
        {/* Row 1: Networking, Infra & OS (moves left) */}
        <div className="marquee-track flex w-max animate-marquee-left will-change-transform">
          <div className="flex shrink-0 gap-4 pr-4">
            {rowOneHalf.map((item, index) => (
              <MarqueeCard key={`row1-a-${item.name}-${index}`} item={item} />
            ))}
          </div>
          <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
            {rowOneHalf.map((item, index) => (
              <MarqueeCard key={`row1-b-${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Software, Cloud & AI (moves right) */}
        <div className="marquee-track flex w-max animate-marquee-right will-change-transform">
          <div className="flex shrink-0 gap-4 pr-4">
            {rowTwoHalf.map((item, index) => (
              <MarqueeCard key={`row2-a-${item.name}-${index}`} item={item} />
            ))}
          </div>
          <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
            {rowTwoHalf.map((item, index) => (
              <MarqueeCard key={`row2-b-${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
