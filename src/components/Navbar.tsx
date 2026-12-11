import { type MouseEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { navLinks, profileData } from '../data/cvData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (isAtBottom && navLinks.length > 0) {
        setActiveSection(navLinks[navLinks.length - 1].href);
        return;
      }

      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const link of navLinks) {
        const id = link.href.replace('#', '');
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            current = link.href;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    if (closeMobile) setMobileOpen(false);
    if (href === '#home') {
      e.preventDefault();
      window.history.replaceState(null, '', '#home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-mist/10 bg-ink/80 backdrop-blur-xl py-3'
            : 'border-b border-transparent bg-ink/40 backdrop-blur-md py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group inline-flex items-baseline gap-0.5 text-2xl font-black tracking-tight text-paper transition-colors hover:text-white"
            aria-label={`${profileData.brandName} Home`}
          >
            <span>{profileData.brandName}</span>
            <span className="text-ember transition-transform duration-300 group-hover:scale-125">
              °
            </span>
          </a>

          {/* Right: Desktop Navigation */}
          <nav
            className="hidden items-center gap-5 md:flex lg:gap-7"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`group relative py-1 text-sm font-medium uppercase tracking-[0.12em] transition-colors ${
                    isActive ? 'text-white' : 'text-mist/75 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-ember transition-transform duration-300 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Mobile Animated Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-mist/15 bg-ink-soft text-mist transition-colors hover:border-ember/60 md:hidden"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="block h-0.5 w-5 rounded-full bg-paper"
            />
            <motion.span
              animate={
                mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.22 }}
              className="block h-0.5 w-5 rounded-full bg-ember"
            />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[39] flex flex-col justify-between overflow-y-auto bg-ink/95 px-6 pb-8 pt-24 backdrop-blur-2xl md:hidden"
          >
            <nav
              className="flex flex-col divide-y divide-mist/10"
              aria-label="Mobile Navigation"
            >
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, true)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.25 }}
                  className="group flex items-center justify-between py-3.5 text-2xl font-extrabold uppercase tracking-tight text-paper transition-colors hover:text-ember sm:py-4 sm:text-3xl"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold tracking-widest text-ember">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-mist/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ember" />
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-mist/10 pt-5 text-xs uppercase tracking-[0.16em] text-mist/55">
              <span>{profileData.location}</span>
              <span>{profileData.edition}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
