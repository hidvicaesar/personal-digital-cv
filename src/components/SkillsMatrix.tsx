import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cpu, Radio, Server, Sparkles, Users } from 'lucide-react';
import { skillCategories, skillsList } from '../data/cvData';
import type { SkillCategory, SkillFilter, SkillLevel } from '../types/cv';

const categoryIcons: Record<SkillCategory, typeof Radio> = {
  'Telecom & RF': Radio,
  'Network Ops': Server,
  'Software & Web': Cpu,
  'AI & IoT': Sparkles,
  'Soft Skills': Users,
};

function levelToBars(level: SkillLevel): number {
  if (level === 'Advanced') return 3;
  if (level === 'Proficient') return 2;
  return 1;
}

export function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState<SkillFilter>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skillsList
      : skillsList.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative z-[25] -mt-12 scroll-mt-16 rounded-t-[40px] bg-paper px-5 pb-32 pt-20 text-paper-ink shadow-[0_-24px_60px_rgba(0,0,0,0.45)] sm:px-8 sm:pb-40 sm:pt-28 md:rounded-t-[60px]"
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
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
                  isActive
                    ? 'border-paper-ink bg-paper-ink text-paper shadow-[0_10px_24px_rgba(26,23,20,0.2)]'
                    : 'border-paper-ink/20 bg-white/45 text-paper-ink/80 hover:border-ember hover:bg-white/80 hover:text-paper-ink'
                }`}
              >
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                )}
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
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

        {/* Filtered Skills Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredSkills.map((skill, idx) => {
              const Icon = categoryIcons[skill.category];
              const bars = levelToBars(skill.level);

              return (
                <motion.article
                  key={skill.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.03, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.18 } }}
                  className="group flex flex-col justify-between rounded-3xl border border-paper-ink/15 bg-white/60 p-6 transition-[background-color,border-color,box-shadow] duration-200 hover:border-ember/60 hover:bg-white/90 hover:shadow-[0_18px_40px_rgba(26,23,20,0.08)]"
                >
                  <div>
                    {/* Top Row: Category + Signal Level */}
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-ink/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-paper-ink/80">
                        <Icon className="h-3.5 w-3.5 text-ember" />
                        {skill.category}
                      </span>

                      <div
                        className="flex items-center gap-2"
                        title={`Level: ${skill.level}`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-paper-ink/55">
                          {skill.level}
                        </span>
                        <div className="flex items-end gap-0.5" aria-hidden="true">
                          {[1, 2, 3].map((step) => (
                            <span
                              key={step}
                              className={`w-1 rounded-full transition-colors ${
                                step === 1
                                  ? 'h-2'
                                  : step === 2
                                    ? 'h-3'
                                    : 'h-4'
                              } ${
                                step <= bars ? 'bg-ember' : 'bg-paper-ink/20'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Title & Kind */}
                    <div className="mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ember-deep">
                        {skill.kind}
                      </span>
                      <h3 className="mt-0.5 text-xl font-extrabold leading-snug tracking-tight text-paper-ink transition-colors group-hover:text-ember-deep">
                        {skill.name}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-paper-ink/75">
                      {skill.summary}
                    </p>
                  </div>

                  {/* Tool Chips */}
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-paper-ink/10 pt-4">
                    {skill.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-paper-ink/10 bg-paper px-2.5 py-1 text-xs font-semibold text-paper-ink/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
