import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { skillCategories, skillsList } from '../data/cvData';
import type { SkillCategory, SkillFilter, SkillItem, SkillLevel } from '../types/cv';
import Folder, { type FolderItem } from './Folder';

const DOMAIN_CATEGORIES: SkillCategory[] = [
  'Telecom & RF',
  'Network Ops',
  'Software & Web',
  'AI & IoT',
  'Soft Skills',
];

function levelToBars(level: SkillLevel): number {
  if (level === 'Advanced') return 3;
  if (level === 'Proficient') return 2;
  return 1;
}

function SkillPaperContent({ skill }: { skill: SkillItem }) {
  const bars = levelToBars(skill.level);

  return (
    <div
      className="box-border flex h-full flex-col justify-between text-left text-paper-ink"
      style={{ padding: 'calc(11px * var(--folder-scale))' }}
    >
      <div>
        <div
          className="flex items-center justify-between gap-1"
          style={{ marginBottom: 'calc(4px * var(--folder-scale))' }}
        >
          <span
            className="truncate font-bold uppercase tracking-[0.12em] text-ember-deep"
            style={{ fontSize: 'calc(6.8px * var(--folder-scale))' }}
          >
            {skill.kind}
          </span>

          <span className="flex shrink-0 items-end gap-[1.5px]" title={skill.level}>
            {[1, 2, 3].map((step) => (
              <span
                key={step}
                className={`rounded-full ${step <= bars ? 'bg-ember' : 'bg-paper-ink/20'}`}
                style={{
                  width: 'calc(2.5px * var(--folder-scale))',
                  height: `calc(${step === 1 ? 4 : step === 2 ? 6.5 : 9}px * var(--folder-scale))`,
                }}
              />
            ))}
          </span>
        </div>

        <h4
          className="line-clamp-2 font-black leading-[1.18] tracking-tight text-paper-ink"
          style={{ fontSize: 'calc(9.5px * var(--folder-scale))' }}
        >
          {skill.name}
        </h4>

        <p
          className="line-clamp-4 leading-[1.35] text-paper-ink/70"
          style={{
            marginTop: 'calc(5px * var(--folder-scale))',
            fontSize: 'calc(7.3px * var(--folder-scale))',
          }}
        >
          {skill.summary}
        </p>
      </div>

      <div
        className="flex flex-wrap border-t border-paper-ink/10"
        style={{
          gap: 'calc(3px * var(--folder-scale))',
          paddingTop: 'calc(5px * var(--folder-scale))',
        }}
      >
        {skill.tools.slice(0, 3).map((tool) => (
          <span
            key={tool}
            className="rounded bg-paper font-semibold text-paper-ink/85"
            style={{
              padding: 'calc(1.5px * var(--folder-scale)) calc(4px * var(--folder-scale))',
              fontSize: 'calc(6.5px * var(--folder-scale))',
            }}
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

function toFolderItems(skills: SkillItem[]): FolderItem[] {
  return skills.map((skill) => ({
    title: skill.name,
    content: <SkillPaperContent skill={skill} />,
  }));
}

const DOMAIN_FOLDER_ITEMS: Record<SkillCategory, FolderItem[]> = {
  'Telecom & RF': toFolderItems(
    skillsList.filter((s) => s.category === 'Telecom & RF')
  ),
  'Network Ops': toFolderItems(
    skillsList.filter((s) => s.category === 'Network Ops')
  ),
  'Software & Web': toFolderItems(
    skillsList.filter((s) => s.category === 'Software & Web')
  ),
  'AI & IoT': toFolderItems(skillsList.filter((s) => s.category === 'AI & IoT')),
  'Soft Skills': toFolderItems(
    skillsList.filter((s) => s.category === 'Soft Skills')
  ),
};

export function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState<SkillFilter>('All');
  const [viewportWidth, setViewportWidth] = useState(1280);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isCompact = viewportWidth < 640;

  return (
    <section
      id="skills"
      className="relative z-[25] scroll-mt-16 rounded-[40px] bg-paper px-5 py-20 text-paper-ink shadow-[0_0_60px_rgba(0,0,0,0.45)] sm:px-8 sm:py-28 md:rounded-[60px]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-paper-ink/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-ember-deep">
              05 — Capability Matrix
            </p>
            <h2 className="text-[2.5rem] font-black uppercase leading-[0.94] tracking-tight text-paper-ink sm:text-7xl md:text-8xl">
              Skills <span className="text-ember">&amp;</span>
              <br />
              Tooling
            </h2>
          </div>

          <p className="max-w-md text-sm font-medium leading-relaxed text-paper-ink/70 sm:text-base">
            Kombinasi keahlian teknis telekomunikasi, operasional jaringan,
            rekayasa perangkat lunak, serta karakter kolaborasi kerja.
          </p>
        </div>

        {/* Interactive Filter Pills */}
        <div
          className="mb-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {skillCategories.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? skillsList.length
                : skillsList.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 ${isActive
                  ? 'border-paper-ink bg-paper-ink text-paper shadow-[0_10px_24px_rgba(26,23,20,0.2)]'
                  : 'border-paper-ink/20 bg-white/45 text-paper-ink/80 hover:border-ember hover:bg-white/80 hover:text-paper-ink'
                  }`}
              >
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                )}
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${isActive
                    ? 'bg-paper/15 text-paper'
                    : 'bg-paper-ink/10 text-paper-ink/65'
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Smooth 240Hz Interactive Folder Stage */}
        <AnimatePresence mode="wait">
          {activeCategory === 'All' ? (
            /* ALL View: 5 Clean Folders with only single tab label each */
            <motion.div
              key="all-folders"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-x-8 gap-y-24 pb-8 pt-20 sm:grid-cols-2 lg:grid-cols-3"
            >
              {DOMAIN_CATEGORIES.map((domain) => (
                <div
                  key={domain}
                  className="flex min-h-[240px] items-end justify-center"
                >
                  <Folder
                    label={domain}
                    items={DOMAIN_FOLDER_ITEMS[domain]}
                    mode="flap"
                    variant="solid"
                    layout="spread"
                    color="#c5580f"
                    paperColor="#ffffff"
                    tabPosition="right"
                    openOn="click"
                    size={isCompact ? 0.92 : 1.0}
                    frost={0.25}
                    tilt={0.5}
                    speed={1}
                    bounce={0.4}
                    peek
                    intro
                    draggable
                    zoomOnClick
                    theme="light"
                  />
                </div>
              ))}
            </motion.div>
          ) : (
            /* Focused Single-Category View: Large Centerpiece Folder (size 1.3) */
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[400px] items-center justify-center pb-10 pt-24 sm:min-h-[460px] sm:pt-32"
            >
              <Folder
                key={activeCategory}
                label={activeCategory}
                items={DOMAIN_FOLDER_ITEMS[activeCategory]}
                mode="flap"
                variant="solid"
                layout="spread"
                color="#c5580f"
                paperColor="#ffffff"
                tabPosition="right"
                openOn="click"
                size={isCompact ? 0.95 : 1.3}
                frost={0.25}
                tilt={0.5}
                speed={1}
                bounce={0.4}
                peek
                intro
                draggable
                zoomOnClick
                theme="light"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
