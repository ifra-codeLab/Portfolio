import { ArrowUpRight, Mail } from 'lucide-react';
import { CV_FILE_PATH, NAV_ITEMS, PROFILE, type PageId } from '../data/cvData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight text-[#351E28] dark:text-[#F2ECE4]">
              {PROFILE.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
              Junior Full-Stack Developer and BS Computer Science student based in {PROFILE.location}.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="focus-ring inline-flex items-center gap-1.5 font-medium text-[#7B2634] underline decoration-[#B69F8F] underline-offset-4 transition-colors hover:text-[#5F1C27] dark:text-[#DF8E9C] dark:hover:text-[#F0B5BF]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#5E4449] dark:text-[#CEBAA9]">
              Navigation
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="focus-ring w-fit cursor-pointer text-left text-sm text-[#351E28] transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#5E4449] dark:text-[#CEBAA9]">
              Documents
            </p>
            <div className="mt-3 flex flex-col gap-2.5 text-sm">
              <a
                href={CV_FILE_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex w-fit items-center gap-1 text-[#351E28] transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
              >
                <span>View CV PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={CV_FILE_PATH}
                download="Ifra_Waqar_CV.pdf"
                className="focus-ring inline-flex w-fit items-center gap-1 text-[#351E28] transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-6 text-xs text-[#5E4449] sm:flex-row sm:items-center sm:justify-between dark:text-[#CEBAA9]">
          <p>© {year} {PROFILE.name}. Built with React, Tailwind CSS, DaisyUI, and Framer Motion.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
