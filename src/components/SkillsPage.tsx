import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory, type SkillItem } from '../data/cvData';

type CategoryFilter = 'all' | SkillCategory['id'];

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSkill, setActiveSkill] = useState<{
    category: string;
    skill: SkillItem;
  } | null>({
    category: SKILL_CATEGORIES[0].label,
    skill: SKILL_CATEGORIES[0].skills[0],
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => ({
        ...cat,
        skills: normalizedQuery
          ? cat.skills.filter(
              (s) =>
                s.name.toLowerCase().includes(normalizedQuery) ||
                s.context.toLowerCase().includes(normalizedQuery)
            )
          : cat.skills,
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const totalVisibleSkills = filteredCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
            Capabilities
          </p>
          <h1 className="font-display mt-2 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.12] font-semibold tracking-tight text-[#351E28] dark:text-[#F2ECE4]">
            Technical &amp; professional skills
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
            Filter by category, search by keyword, or select any skill to read how it supports my development work.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full max-w-xs">
          <label htmlFor="skill-search" className="sr-only">
            Search skills
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5E4449] dark:text-[#CEBAA9]" />
          <input
            id="skill-search"
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filter skills..."
            className="input focus-ring h-11 w-full rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-card)] pr-10 pl-10 text-sm text-[#351E28] placeholder:text-[#755A5E] dark:text-[#F2ECE4] dark:placeholder:text-[#A89283]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="focus-ring absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#5E4449] hover:text-[#351E28] dark:text-[#CEBAA9] dark:hover:text-[#F2ECE4]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* Category Segmented Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`focus-ring cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-[#7B2634] text-[#F2ECE4] dark:bg-[#9E3547]'
                : 'text-[#5E4449] hover:text-[#351E28] dark:text-[#CEBAA9] dark:hover:text-[#F2ECE4]'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`focus-ring cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-[#7B2634] text-[#F2ECE4] dark:bg-[#9E3547]'
                    : 'text-[#5E4449] hover:text-[#351E28] dark:text-[#CEBAA9] dark:hover:text-[#F2ECE4]'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        <p className="font-mono-tech text-xs text-[#5E4449] dark:text-[#CEBAA9]">
          Showing {totalVisibleSkills} {totalVisibleSkills === 1 ? 'skill' : 'skills'}
        </p>
      </div>

      {/* Main Split: Skill Directory + Sticky Context Panel */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          {filteredCategories.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center">
              <p className="font-display text-lg font-semibold text-[#351E28] dark:text-[#F2ECE4]">
                No matching skills found
              </p>
              <p className="mt-2 text-sm text-[#5E4449] dark:text-[#D4C0B2]">
                Try a different search term or reset your category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="btn focus-ring mt-5 h-10 min-h-10 cursor-pointer rounded-lg border-none bg-[#7B2634] px-5 text-sm font-medium text-[#F2ECE4] shadow-none hover:bg-[#5F1C27] dark:bg-[#9E3547]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <section key={category.id} className="space-y-3">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#351E28] sm:text-2xl dark:text-[#F2ECE4]">
                    {category.label}
                  </h2>
                  <p className="mt-1 text-sm text-[#5E4449] dark:text-[#D4C0B2]">
                    {category.description}
                  </p>
                </div>

                <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {category.skills.map((skill) => {
                    const isSelected = activeSkill?.skill.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setActiveSkill({ category: category.label, skill })}
                        className={`focus-ring flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors ${
                          isSelected
                            ? 'bg-[var(--surface-card)] text-[#7B2634] dark:text-[#DF8E9C]'
                            : 'text-[#351E28] hover:bg-[var(--surface-card)]/70 dark:text-[#F2ECE4]'
                        }`}
                      >
                        <span className="text-sm font-medium sm:text-[15px]">
                          {skill.name}
                        </span>
                        <span className="shrink-0 text-xs text-[#5E4449] dark:text-[#CEBAA9]">
                          {isSelected ? 'Selected' : 'View note'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>

        {/* Sticky Detail Note */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7">
            <p className="text-xs font-medium text-[#7B2634] dark:text-[#DF8E9C]">
              Skill context
            </p>
            <AnimatePresence mode="wait">
              {activeSkill ? (
                <motion.div
                  key={activeSkill.skill.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3"
                >
                  <p className="text-xs text-[#5E4449] dark:text-[#CEBAA9]">
                    {activeSkill.category}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#351E28] dark:text-[#F2ECE4]">
                    {activeSkill.skill.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
                    {activeSkill.skill.context}
                  </p>
                </motion.div>
              ) : (
                <p className="mt-3 text-sm text-[#5E4449] dark:text-[#D4C0B2]">
                  Select any skill from the list to view how it applies to my experience.
                </p>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
}
