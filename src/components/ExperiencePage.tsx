import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/cvData';

type FilterType = 'all' | 'projects' | 'marketing' | 'administration';
type ViewportMode = 'desktop' | 'tablet' | 'mobile';

const FILTER_OPTIONS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'projects', label: 'University Projects' },
  { id: 'marketing', label: 'Digital Marketing' },
  { id: 'administration', label: 'Administration' },
];

const VIEWPORT_MODES: {
  id: ViewportMode;
  label: string;
  widthClass: string;
  gridClass: string;
  description: string;
}[] = [
  {
    id: 'desktop',
    label: 'Desktop',
    widthClass: 'max-w-full',
    gridClass: 'grid-cols-3',
    description: 'Balanced multi-column editorial grid with full breathing room.',
  },
  {
    id: 'tablet',
    label: 'Tablet',
    widthClass: 'max-w-xl',
    gridClass: 'grid-cols-2',
    description: 'Comfortable two-column adaptation with preserved typographic rhythm.',
  },
  {
    id: 'mobile',
    label: 'Mobile',
    widthClass: 'max-w-xs',
    gridClass: 'grid-cols-1',
    description: 'Focused single-column flow with touch-friendly controls.',
  },
];

export default function ExperiencePage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCES[0].id);
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');

  const filteredExperiences: ExperienceItem[] =
    filter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === filter);

  const activeViewport =
    VIEWPORT_MODES.find((mode) => mode.id === viewportMode) ?? VIEWPORT_MODES[0];

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pt-10 sm:space-y-20 sm:px-6 sm:pt-14 lg:px-8">
      {/* Header & Interactive Role Filter */}
      <section className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
            Career History
          </p>
          <h1 className="font-display mt-2 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.12] font-semibold tracking-tight text-[#351E28] dark:text-[#F2ECE4]">
            Professional experience
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
            University full-stack builds in Python alongside real-world roles in remote digital marketing and educational administration.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter experience by category"
          className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                className={`focus-ring cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-[#7B2634] text-[#F2ECE4] dark:bg-[#9E3547]'
                    : 'text-[#5E4449] hover:text-[#351E28] dark:text-[#CEBAA9] dark:hover:text-[#F2ECE4]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Role Timeline Cards */}
      <section className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredExperiences.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.article
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-9"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-start">
                  <div>
                    <p className="text-xs font-medium text-[#5E4449] dark:text-[#CEBAA9]">
                      <span>{exp.companyOrSetting}</span>
                      <span aria-hidden="true" className="mx-2 text-[#B69F8F]">
                        ·
                      </span>
                      <span>{exp.locationOrMode}</span>
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-semibold text-[#351E28] sm:text-3xl dark:text-[#F2ECE4]">
                      {exp.role}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5E4449] sm:text-base dark:text-[#D4C0B2]">
                      {exp.summary}
                    </p>
                  </div>
                  <p className="font-mono-tech shrink-0 text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
                    {exp.period}
                  </p>
                </div>

                <div className="pt-6">
                  <p className="text-xs font-semibold text-[#5E4449] dark:text-[#CEBAA9]">
                    Key responsibilities
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-8">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#351E28] sm:text-[15px] dark:text-[#F2ECE4]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B2634] dark:bg-[#DF8E9C]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="focus-ring inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#7B2634] transition-colors hover:text-[#5F1C27] dark:text-[#DF8E9C] dark:hover:text-[#F0B5BF]"
                  >
                    <span>
                      {isExpanded
                        ? 'Hide how this informs my full-stack work'
                        : 'See how this informs my full-stack work'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl bg-[var(--surface-subtle)] p-5 md:grid-cols-3">
                          {exp.transferableValue.map((value, idx) => (
                            <div key={value}>
                              <p className="font-mono-tech text-xs text-[#7B2634] dark:text-[#DF8E9C]">
                                0{idx + 1}.
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#351E28] dark:text-[#F2ECE4]">
                                {value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </section>

      {/* Interactive Responsive Layout Preview (Craft Demonstration) */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
              Interactive Preview
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#351E28] sm:text-3xl dark:text-[#F2ECE4]">
              Responsive grid demonstration
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
              Switch viewport modes below to preview how clean CSS Grid and accessible typography adapt across devices.
            </p>
          </div>

          <div
            role="group"
            aria-label="Preview screen width"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
          >
            {VIEWPORT_MODES.map((mode) => {
              const isActive = viewportMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewportMode(mode.id)}
                  className={`focus-ring inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? 'bg-[#351E28] text-[#F2ECE4] dark:bg-[#9E3547]'
                      : 'text-[#5E4449] hover:text-[#351E28] dark:text-[#CEBAA9] dark:hover:text-[#F2ECE4]'
                  }`}
                >
                  {mode.id === 'desktop' && <Monitor className="h-3.5 w-3.5" />}
                  {mode.id === 'tablet' && <Tablet className="h-3.5 w-3.5" />}
                  {mode.id === 'mobile' && <Smartphone className="h-3.5 w-3.5" />}
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center">
          <div
            className={`w-full rounded-xl border border-[var(--border-taupe)] bg-[var(--surface-canvas)] p-4 transition-all duration-300 sm:p-6 ${activeViewport.widthClass}`}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 text-xs text-[#5E4449] dark:text-[#CEBAA9]">
              <span className="font-medium text-[#351E28] dark:text-[#F2ECE4]">
                {activeViewport.label} layout
              </span>
              <span>{activeViewport.gridClass.replace('grid-cols-', '')} column{activeViewport.id === 'mobile' ? '' : 's'}</span>
            </div>

            <div className={`grid gap-3 ${activeViewport.gridClass}`}>
              {[
                { title: 'Semantic HTML5', detail: 'Clear landmarks and logical reading order.' },
                { title: 'Adaptive CSS3', detail: 'Fluid spacing that preserves legibility.' },
                { title: 'Accessible UI', detail: 'Readable contrast and keyboard focus states.' },
              ].map((tile) => (
                <div
                  key={tile.title}
                  className="rounded-lg bg-[var(--surface-card)] p-4"
                >
                  <p className="font-display text-sm font-semibold text-[#351E28] dark:text-[#F2ECE4]">
                    {tile.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
                    {tile.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-[#5E4449] dark:text-[#CEBAA9]">
            {activeViewport.description}
          </p>
        </div>
      </section>
    </div>
  );
}
