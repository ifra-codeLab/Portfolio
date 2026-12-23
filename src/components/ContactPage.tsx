import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CV_FILE_PATH, PROFILE } from '../data/cvData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [submittedNote, setSubmittedNote] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Ignore clipboard permission errors silently while still showing confirmation fallback
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const buildFormattedDraft = () => {
    const finalSubject = subject.trim() || `Portfolio inquiry from ${name.trim()}`;
    const body = `Hi Ifra,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`;
    return { finalSubject, body };
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const { finalSubject, body } = buildFormattedDraft();
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedNote(true);
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    const { finalSubject, body } = buildFormattedDraft();
    const fullText = `To: ${PROFILE.email}\nSubject: ${finalSubject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      // Fallback handled cleanly
    }
    setCopiedDraft(true);
    window.setTimeout(() => setCopiedDraft(false), 2400);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Contact Details */}
        <section className="space-y-8 lg:col-span-5">
          <div>
            <p className="text-sm font-medium text-[#7B2634] dark:text-[#DF8E9C]">
              Contact
            </p>
            <h1 className="font-display mt-2 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.12] font-semibold tracking-tight text-[#351E28] [text-wrap:balance] dark:text-[#F2ECE4]">
              Let&apos;s work together
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#5E4449] dark:text-[#D4C0B2]">
              {PROFILE.seeking} Feel free to reach out regarding junior full-stack roles, internships, or remote collaborations.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            <div className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#5E4449] dark:text-[#CEBAA9]">
                  Email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="focus-ring mt-1 inline-flex items-center gap-2 truncate text-sm font-medium text-[#351E28] hover:text-[#7B2634] sm:text-base dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#7B2634] dark:text-[#DF8E9C]" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="focus-ring inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-card)] px-3 text-xs font-medium text-[#351E28] transition-colors hover:border-[#7B2634] hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:border-[#DF8E9C]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="py-4">
              <p className="text-xs font-medium text-[#5E4449] dark:text-[#CEBAA9]">
                Location
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#351E28] sm:text-base dark:text-[#F2ECE4]">
                <MapPin className="h-4 w-4 shrink-0 text-[#7B2634] dark:text-[#DF8E9C]" />
                <span>{PROFILE.location}</span>
              </p>
            </div>

            <div className="py-4">
              <p className="text-xs font-medium text-[#5E4449] dark:text-[#CEBAA9]">
                Curriculum Vitae
              </p>
              <a
                href={CV_FILE_PATH}
                download="Ifra_Waqar_CV.pdf"
                className="focus-ring mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#7B2634] underline decoration-[#B69F8F] underline-offset-4 transition-colors hover:text-[#5F1C27] dark:text-[#DF8E9C] dark:hover:text-[#F0B5BF]"
              >
                <Download className="h-4 w-4" />
                <span>Download Ifra_Waqar_CV.pdf</span>
              </a>
            </div>
          </div>
        </section>

        {/* Right Interactive Message Composer */}
        <section className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-9"
          >
            <h2 className="font-display text-2xl font-semibold text-[#351E28] dark:text-[#F2ECE4]">
              Compose a message
            </h2>
            <p className="mt-1.5 text-sm text-[#5E4449] dark:text-[#D4C0B2]">
              Fill out the fields below to launch your email client with a pre-filled draft, or copy the message directly.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-medium text-[#351E28] dark:text-[#F2ECE4]"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Sara Ahmed"
                  className="input focus-ring h-11 w-full rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-canvas)] px-3.5 text-sm text-[#351E28] placeholder:text-[#755A5E] dark:text-[#F2ECE4] dark:placeholder:text-[#A89283]"
                />
                {errors.name && (
                  <p role="alert" className="text-xs font-medium text-[#7B2634] dark:text-[#DF8E9C]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium text-[#351E28] dark:text-[#F2ECE4]"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="sara@company.com"
                  className="input focus-ring h-11 w-full rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-canvas)] px-3.5 text-sm text-[#351E28] placeholder:text-[#755A5E] dark:text-[#F2ECE4] dark:placeholder:text-[#A89283]"
                />
                {errors.email && (
                  <p role="alert" className="text-xs font-medium text-[#7B2634] dark:text-[#DF8E9C]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-1.5">
              <label
                htmlFor="contact-subject"
                className="text-sm font-medium text-[#351E28] dark:text-[#F2ECE4]"
              >
                Subject <span className="font-normal text-[#5E4449] dark:text-[#CEBAA9]">(optional)</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Junior Full-Stack Developer opportunity"
                className="input focus-ring h-11 w-full rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-canvas)] px-3.5 text-sm text-[#351E28] placeholder:text-[#755A5E] dark:text-[#F2ECE4] dark:placeholder:text-[#A89283]"
              />
            </div>

            <div className="mt-5 flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-sm font-medium text-[#351E28] dark:text-[#F2ECE4]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share a brief note about the role, team, or project..."
                className="textarea focus-ring w-full rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-canvas)] px-3.5 py-3 text-sm leading-relaxed text-[#351E28] placeholder:text-[#755A5E] dark:text-[#F2ECE4] dark:placeholder:text-[#A89283]"
              />
              {errors.message && (
                <p role="alert" className="text-xs font-medium text-[#7B2634] dark:text-[#DF8E9C]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="btn focus-ring inline-flex h-11 min-h-11 cursor-pointer items-center gap-2 rounded-lg border-none bg-[#7B2634] px-6 text-sm font-medium text-[#F2ECE4] shadow-none transition-colors hover:bg-[#5F1C27] dark:bg-[#9E3547] dark:hover:bg-[#B24256]"
              >
                <Send className="h-4 w-4" />
                <span>Open in Email App</span>
              </button>

              <button
                type="button"
                onClick={handleCopyDraft}
                className="btn focus-ring inline-flex h-11 min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-taupe)] bg-transparent px-5 text-sm font-medium text-[#351E28] shadow-none transition-colors hover:border-[#7B2634] hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:border-[#DF8E9C] dark:hover:text-[#DF8E9C]"
              >
                {copiedDraft ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Draft Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Message Draft</span>
                  </>
                )}
              </button>
            </div>

            {submittedNote && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-sm text-[#5E4449] dark:text-[#D4C0B2]"
              >
                Your email draft is ready. If no mail app opened automatically, use{' '}
                <span className="font-medium text-[#351E28] dark:text-[#F2ECE4]">
                  Copy Message Draft
                </span>{' '}
                and send it to {PROFILE.email}.
              </motion.p>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
