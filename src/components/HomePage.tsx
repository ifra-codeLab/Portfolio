import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import {
  CV_FILE_PATH,
  KEY_FACTS,
  MARQUEE_ITEMS,
  PALETTE_SWATCHES,
  PROFILE,
  type PageId,
} from '../data/cvData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const SECTION_PREVIEWS: {
  index: string;
  title: string;
  summary: string;
  actionLabel: string;
  target: PageId;
}[] = [
  {
    index: '01',
    title: 'About & Education',
    summary:
      'BS Computer Science at Virtual University of Lahore (2027), grounded in web development, marketing, entrepreneurship, and seven core strengths.',
    actionLabel: 'Read profile',
    target: 'about',
  },
  {
    index: '02',
    title: 'Experience & Projects',
    summary:
      'University builds (ATM Machine and Weather Condition App in Python) alongside remote Digital Marketing and Office Administration roles.',
    actionLabel: 'View experience',
    target: 'experience',
  },
  {
    index: '03',
    title: 'Technical Skills',
    summary:
      'HTML5, CSS3, JavaScript (ES6+), React.js, Python, Django, REST APIs, Tailwind CSS, Bootstrap, Git, GitHub, and AI-assisted tooling.',
    actionLabel: 'Browse skills',
    target: 'skills',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((current) => (current === hex ? null : current));
      }, 1800);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((current) => (current === hex ? null : current));
      }, 1800);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Split-Screen Editorial Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="mx-2 text-[#B69F8F]">
                  ·
                </span>
                <span className="text-[#5E4449] dark:text-[#CEBAA9]">
                  Junior Full-Stack Developer
                </span>
              </p>

              <h1 className="font-display mt-5 max-w-2xl text-[clamp(2.5rem,5vw,4.1rem)] leading-[1.08] font-semibold tracking-tight text-[#351E28] [text-wrap:balance] dark:text-[#F2ECE4]">
                {PROFILE.displayHeadline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#5E4449] sm:text-lg dark:text-[#D4C0B2]">
                {PROFILE.shortLead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('experience')}
                  className="btn focus-ring inline-flex h-11 min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border-none bg-[#7B2634] px-6 text-sm font-medium text-[#F2ECE4] shadow-none transition-colors hover:bg-[#5F1C27] dark:bg-[#9E3547] dark:hover:bg-[#B24256]"
                >
                  <span>Explore Experience</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={CV_FILE_PATH}
                  download="Ifra_Waqar_CV.pdf"
                  className="focus-ring inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-[#351E28] underline decoration-[#B69F8F] underline-offset-4 transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Interactive Signature Palette Strip */}
            <div className="mt-12 border-t border-[var(--border-hairline)] pt-6">
              <div className="mb-3 flex items-center justify-between text-xs text-[#5E4449] dark:text-[#CEBAA9]">
                <span>Palette used across this portfolio</span>
                <span>{copiedHex ? `Copied ${copiedHex}` : 'Click a swatch to copy'}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PALETTE_SWATCHES.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      style={{
                        backgroundColor: swatch.hex,
                        color: swatch.textColor,
                      }}
                      className="focus-ring group flex min-h-16 cursor-pointer flex-col justify-between rounded-lg border border-[#351E28]/15 p-3 text-left transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#F2ECE4]/15"
                    >
                      <span className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="truncate">{swatch.name}</span>
                        {isCopied ? (
                          <Check className="h-3 w-3 shrink-0" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
                        )}
                      </span>
                      <span className="font-mono-tech text-[11px] opacity-90">
                        {swatch.hex}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Editorial Showcase Composition */}
          <div className="lg:col-span-5">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl bg-[#351E28] p-7 text-[#F2ECE4] sm:p-9 dark:border dark:border-[#B69F8F]/25"
            >
              {/* Subtle geometric editorial accent bands built purely in CSS */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#7B2634]/75"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-10 bottom-10 h-28 w-28 rounded-full border border-[#B69F8F]/35"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#CEBAA9]">Portfolio Profile</p>
                  <p className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#F2ECE4]">
                    {PROFILE.name}
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-[#CEBAA9]">IW</span>
              </div>

              <div className="relative z-10 my-10">
                <div className="font-display text-6xl leading-none font-semibold tracking-tight text-[#F2ECE4] sm:text-7xl">
                  IW
                </div>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E5D8CE]">
                  {PROFILE.seeking}
                </p>
              </div>

              <div className="relative z-10 border-t border-[#B69F8F]/30 pt-5">
                <p className="text-xs font-medium text-[#CEBAA9]">Core Technologies</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F2ECE4]">
                  HTML5 <span className="text-[#B69F8F]">·</span> CSS3{' '}
                  <span className="text-[#B69F8F]">·</span> JavaScript{' '}
                  <span className="text-[#B69F8F]">·</span> React.js{' '}
                  <span className="text-[#B69F8F]">·</span> Python{' '}
                  <span className="text-[#B69F8F]">·</span> Django{' '}
                  <span className="text-[#B69F8F]">·</span> Tailwind CSS
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Key Facts Strip below hero split */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-b border-[var(--border-hairline)] py-8 lg:grid-cols-4">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="font-display text-2xl font-semibold tracking-tight text-[#351E28] sm:text-3xl dark:text-[#F2ECE4]">
                {fact.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
                {fact.label}
              </p>
              <p className="mt-0.5 text-xs text-[#5E4449] dark:text-[#CEBAA9]">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-label="Core areas of focus"
        className="overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--surface-subtle)] py-4"
      >
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-10 text-sm font-medium text-[#5E4449] dark:text-[#D4C0B2]"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#B69F8F]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Selected Section Previews */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
              Directory
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#351E28] dark:text-[#F2ECE4]">
              Explore the portfolio
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="focus-ring w-fit cursor-pointer text-sm font-medium text-[#351E28] underline decoration-[#B69F8F] underline-offset-4 transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
          >
            Get in touch
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {SECTION_PREVIEWS.map((section) => (
            <button
              key={section.target}
              type="button"
              onClick={() => onNavigate(section.target)}
              className="focus-ring group flex h-full cursor-pointer flex-col justify-between p-6 text-left transition-colors hover:bg-[var(--surface-card)] sm:p-8"
            >
              <div>
                <p className="font-mono-tech text-xs text-[#7B2634] dark:text-[#DF8E9C]">
                  {section.index}.
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold text-[#351E28] transition-colors group-hover:text-[#7B2634] dark:text-[#F2ECE4] dark:group-hover:text-[#DF8E9C]">
                  {section.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
                  {section.summary}
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#351E28] transition-colors group-hover:text-[#7B2634] dark:text-[#F2ECE4] dark:group-hover:text-[#DF8E9C]">
                <span>{section.actionLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
