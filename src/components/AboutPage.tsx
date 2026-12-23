import { motion } from 'framer-motion';
import { ArrowUpRight, Download, GraduationCap, MapPin } from 'lucide-react';
import {
  CV_FILE_PATH,
  EDUCATION,
  PROFILE,
  STRENGTHS,
  type PageId,
} from '../data/cvData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pt-10 sm:space-y-20 sm:px-6 sm:pt-14 lg:px-8">
      {/* Intro & Summary Split */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
            About
          </p>
          <h1 className="font-display mt-2 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.12] font-semibold tracking-tight text-[#351E28] [text-wrap:balance] dark:text-[#F2ECE4]">
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-base font-medium text-[#5E4449] dark:text-[#CEBAA9]">
            {PROFILE.headline}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#5E4449] dark:text-[#D4C0B2]">
            <MapPin className="h-4 w-4 shrink-0 text-[#7B2634] dark:text-[#DF8E9C]" />
            <span>{PROFILE.location}</span>
          </p>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-[#351E28] dark:text-[#F2ECE4]">
            Professional Summary
          </h2>
          <p className="max-w-[65ch] text-base leading-[1.75] text-[#5E4449] dark:text-[#D4C0B2]">
            {PROFILE.summary}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={CV_FILE_PATH}
              download="Ifra_Waqar_CV.pdf"
              className="btn focus-ring inline-flex h-11 min-h-11 items-center gap-2 rounded-lg border-none bg-[#7B2634] px-5 text-sm font-medium text-[#F2ECE4] shadow-none transition-colors hover:bg-[#5F1C27] dark:bg-[#9E3547] dark:hover:bg-[#B24256]"
            >
              <Download className="h-4 w-4" />
              <span>Download Full CV</span>
            </a>
            <a
              href={CV_FILE_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-[#351E28] underline decoration-[#B69F8F] underline-offset-4 transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
            >
              <span>Open PDF in new tab</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Education Band */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </p>
            <p className="font-mono-tech mt-2 text-sm text-[#5E4449] dark:text-[#CEBAA9]">
              {EDUCATION.graduation}
            </p>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-display text-2xl font-semibold text-[#351E28] sm:text-3xl dark:text-[#F2ECE4]">
              {EDUCATION.degree}
            </h2>
            <p className="mt-1.5 text-base font-medium text-[#5E4449] dark:text-[#D4C0B2]">
              {EDUCATION.institution}
            </p>
            <p className="mt-4 text-sm text-[#5E4449] dark:text-[#CEBAA9]">
              <span className="font-semibold text-[#351E28] dark:text-[#F2ECE4]">
                Focus areas:
              </span>{' '}
              {EDUCATION.focusAreas.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* Strengths Editorial Index */}
      <section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
              Working Principles
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#351E28] dark:text-[#F2ECE4]">
              Core strengths
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('skills')}
            className="focus-ring w-fit cursor-pointer text-sm font-medium text-[#351E28] underline decoration-[#B69F8F] underline-offset-4 transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
          >
            Browse technical skills
          </button>
        </div>

        <div className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {STRENGTHS.map((strength, idx) => (
            <motion.div
              key={strength.index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.25,
                delay: idx * 0.035,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-6"
            >
              <span className="font-mono-tech text-xs font-medium text-[#7B2634] sm:col-span-1 dark:text-[#DF8E9C]">
                {strength.index}.
              </span>
              <h3 className="font-display text-lg font-semibold capitalize text-[#351E28] sm:col-span-4 dark:text-[#F2ECE4]">
                {strength.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#5E4449] sm:col-span-7 sm:text-base dark:text-[#D4C0B2]">
                {strength.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
