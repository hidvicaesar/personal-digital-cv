import { motion } from 'motion/react';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { experienceEducationList } from '../data/cvData';

export function ExperienceEducation() {
  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-16 rounded-t-[40px] bg-paper px-5 pb-32 pt-20 text-paper-ink shadow-[0_-24px_60px_rgba(0,0,0,0.45)] sm:px-8 sm:pb-40 sm:pt-28 md:rounded-t-[60px]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-paper-ink/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-ember-deep">
              03 — Track Record
            </p>
            <h2 className="text-[2.5rem] font-black uppercase leading-[0.94] tracking-tight text-paper-ink sm:text-7xl md:text-8xl">
              Experience <span className="text-ember">&amp;</span>
              <br />
              Education
            </h2>
          </div>

          <p className="max-w-md text-sm font-medium leading-relaxed text-paper-ink/70 sm:text-base">
            Fondasi akademik vokasi telekomunikasi yang dipadukan dengan pengalaman
            operasional TI skala enterprise dan kolaborasi riset teknis.
          </p>
        </div>

        {/* Big Numbered Editorial Rows (01 - 03) */}
        <div className="divide-y divide-paper-ink/15 border-b border-paper-ink/15">
          {experienceEducationList.map((item, idx) => {
            const isEducation = item.type === 'Education';
            const TypeIcon = isEducation ? GraduationCap : Briefcase;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group grid grid-cols-1 gap-6 py-10 transition-colors duration-300 md:grid-cols-12 md:gap-8 md:py-14"
              >
                {/* Big Number Column */}
                <div className="flex items-start justify-between md:col-span-3 md:flex-col md:justify-start md:gap-4">
                  <span className="select-none text-7xl font-black leading-none tracking-tighter text-paper-ink/20 transition-colors duration-300 group-hover:text-ember sm:text-8xl">
                    {item.number}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper-ink/15 bg-paper-ink/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-paper-ink transition-colors duration-300 group-hover:border-ember/40 group-hover:bg-ember group-hover:text-white">
                    <TypeIcon className="h-3.5 w-3.5" />
                    {item.type}
                  </span>
                </div>

                {/* Main Content Column */}
                <div className="space-y-4 md:col-span-6">
                  <div>
                    <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-paper-ink transition-colors duration-300 group-hover:text-ember-deep sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-base font-bold uppercase tracking-wide text-paper-ink/75 sm:text-lg">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-paper-ink/75 sm:text-base">
                    {item.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-snug text-paper-ink/80"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Metadata Column */}
                <div className="flex flex-row flex-wrap items-center justify-between gap-2 md:col-span-3 md:flex-col md:items-end md:justify-start md:text-right">
                  <span className="rounded-xl border border-paper-ink/15 bg-white/55 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-paper-ink">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper-ink/55">
                    <MapPin className="h-3.5 w-3.5 text-ember" />
                    {item.location}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
