import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { personalInfo } from '@/data';

/**
 * Section 11 — Footer.
 * Displays wordmark, role descriptor, social links, location,
 * dynamic copyright year, and a back-to-top action.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-bg)] py-12 sm:py-16">
      <Container size="xl">
        <div className="flex flex-col gap-10">
          {/* Top row */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--color-border)] pb-10">
            <div className="flex flex-col gap-2">
              <a
                href="#home"
                className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--color-text)] w-fit"
              >
                {personalInfo.wordmark}
              </a>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {personalInfo.role}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={personalInfo.linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
              >
                {personalInfo.linkedin.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.github.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
              >
                {personalInfo.github.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-mono text-xs tracking-[0.06em] text-[var(--color-text-muted)]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                © {currentYear} {personalInfo.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{personalInfo.location}</span>
            </div>

            <a
              href="#home"
              className="group inline-flex w-fit items-center gap-2 uppercase tracking-[0.1em] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-[var(--duration-micro)] group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
