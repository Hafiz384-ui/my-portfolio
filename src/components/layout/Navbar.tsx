import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Magnetic } from '@/components/motion/Magnetic';
import { personalInfo } from '@/data';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme } from '@/hooks/useTheme';
import { EDITORIAL_EASE, MOTION_DURATION } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';
  const themeToggleLabel = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  const sectionIds = useMemo(() => personalInfo.navItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[var(--z-nav)] h-[var(--nav-height)]',
        'transition-[background-color,border-color,backdrop-filter] duration-[var(--duration-micro)] ease-[var(--ease-editorial)]',
        isScrolled || isMobileMenuOpen
          ? 'bg-[color-mix(in_srgb,var(--color-bg)_86%,transparent)] backdrop-blur-md border-b border-[var(--color-border)]'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <Container size="xl" className="h-full">
        <div className="flex h-full items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={closeMobileMenu}
            className="font-display text-lg font-semibold tracking-[-0.04em] text-[var(--color-text)] whitespace-nowrap"
          >
            {personalInfo.wordmark}
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {personalInfo.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative py-1 text-sm font-medium transition-colors duration-[var(--duration-micro)] ease-[var(--ease-editorial)] whitespace-nowrap',
                    isActive
                      ? 'text-[var(--color-text)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]',
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[var(--color-accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Theme Toggle & Resume CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeToggleLabel}
              title={themeToggleLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors duration-[var(--duration-micro)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] cursor-pointer"
            >
              {isLight ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Magnetic maxOffset={6}>
              <Button
                variant="secondary"
                size="sm"
                href={personalInfo.resumePath}
                target="_blank"
                rel="noreferrer"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </Magnetic>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeToggleLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)] cursor-pointer"
            >
              {isLight ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)] cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, transition: { duration: MOTION_DURATION.micro, ease: EDITORIAL_EASE } }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, transition: { duration: 0.16, ease: EDITORIAL_EASE } }
            }
            className="lg:hidden absolute inset-x-0 top-[var(--nav-height)] bg-[var(--color-bg)] border-b border-[var(--color-border)] shadow-[var(--shadow-elevated)]"
          >
            <Container size="xl" className="py-6">
              <div className="flex flex-col divide-y divide-[var(--color-border)]">
                {personalInfo.navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={closeMobileMenu}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'flex items-center justify-between py-4 font-display text-xl font-medium tracking-[-0.02em]',
                        isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text)]',
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={themeToggleLabel}
                  className="flex w-full items-center justify-between rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] cursor-pointer"
                >
                  <span>Theme: {isLight ? 'Light' : 'Dark'}</span>
                  {isLight ? (
                    <Moon className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  ) : (
                    <Sun className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  )}
                </button>

                <Button
                  variant="primary"
                  size="md"
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMobileMenu}
                  className="w-full"
                >
                  Download Resume
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
