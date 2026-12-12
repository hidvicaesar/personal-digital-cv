import {
  siCisco,
  siDocker,
  siFastapi,
  siGit,
  siGo,
  siGooglecloud,
  siGrafana,
  siLinux,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siUbuntu,
  siVmware,
  siWireshark,
  type SimpleIcon,
} from 'simple-icons';
import { techMarqueeRowOne, techMarqueeRowTwo } from '../data/cvData';
import type { TechMarqueeItem } from '../types/cv';

const brandLogoMap: Record<string, SimpleIcon> = {
  Cisco: siCisco,
  Linux: siLinux,
  Docker: siDocker,
  Wireshark: siWireshark,
  Grafana: siGrafana,
  Ubuntu: siUbuntu,
  VMware: siVmware,
  Python: siPython,
  React: siReact,
  TypeScript: siTypescript,
  Go: siGo,
  FastAPI: siFastapi,
  'Tailwind CSS': siTailwindcss,
  Git: siGit,
  'Google Cloud': siGooglecloud,
};

function BrandLogoItem({ item }: { item: TechMarqueeItem }) {
  const icon = brandLogoMap[item.name];

  return (
    <div className="group flex shrink-0 items-center gap-3 px-2 py-2 transition-opacity duration-300">
      {icon && (
        <svg
          role="img"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-7 w-7 shrink-0 fill-current text-paper/80 transition-all duration-300 group-hover:scale-110 group-hover:text-ember sm:h-8 sm:w-8"
        >
          <path d={icon.path} />
        </svg>
      )}
      <span className="whitespace-nowrap text-base font-semibold tracking-wide text-mist/75 transition-colors duration-300 group-hover:text-paper sm:text-lg">
        {item.name}
      </span>
    </div>
  );
}

export function TechMarquee() {
  // Duplicate twice per half (4x total) for seamless infinite scrolling on ultrawide screens
  const rowOneHalf = [...techMarqueeRowOne, ...techMarqueeRowOne];
  const rowTwoHalf = [...techMarqueeRowTwo, ...techMarqueeRowTwo];

  return (
    <section
      aria-label="Technology and Telecom Stack"
      className="relative bg-transparent py-10 sm:py-14"
    >
      <div className="edge-fade space-y-6 overflow-hidden sm:space-y-8">
        {/* Row 1: Networking, Infra & OS (moves left) */}
        <div className="marquee-track flex w-max animate-marquee-left will-change-transform">
          <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
            {rowOneHalf.map((item, index) => (
              <BrandLogoItem key={`row1-a-${item.name}-${index}`} item={item} />
            ))}
          </div>
          <div
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
            aria-hidden="true"
          >
            {rowOneHalf.map((item, index) => (
              <BrandLogoItem key={`row1-b-${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Software, Cloud & AI (moves right) */}
        <div className="marquee-track flex w-max animate-marquee-right will-change-transform">
          <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
            {rowTwoHalf.map((item, index) => (
              <BrandLogoItem key={`row2-a-${item.name}-${index}`} item={item} />
            ))}
          </div>
          <div
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
            aria-hidden="true"
          >
            {rowTwoHalf.map((item, index) => (
              <BrandLogoItem key={`row2-b-${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
