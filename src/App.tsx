import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IntroLoader } from './components/IntroLoader';
import { ScrollBackdrop } from './components/ScrollBackdrop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { AboutSection } from './components/AboutSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import {
  ProjectDetailModal,
  StickyProjects,
} from './components/StickyProjects';
import { SkillsMatrix } from './components/SkillsMatrix';
import {
  CertificateDetailModal,
  CertificatesArchive,
} from './components/CertificatesArchive';
import { ContactFooter } from './components/ContactFooter';
import { ArcadeFloatingButton } from './components/ArcadeFloatingButton';
import type { CertificateItem, ProjectItem } from './types/cv';

const INTRO_SESSION_KEY = 'hidvi_intro_seen';

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return false;
  const hasSectionHash = window.location.hash.length > 1;
  let alreadySeen = false;
  try {
    alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    alreadySeen = false;
  }
  return hasSectionHash || alreadySeen;
}

function App() {
  const [initialSkip] = useState<boolean>(shouldSkipIntro);
  const [hasEntered, setHasEntered] = useState<boolean>(initialSkip);
  const [showReloadVeil, setShowReloadVeil] = useState<boolean>(initialSkip);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  const handleStart = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#home');
    }
    setHasEntered(true);
  }, []);

  const handleCloseProject = useCallback(() => setSelectedProject(null), []);
  const handleCloseCertificate = useCallback(
    () => setSelectedCertificate(null),
    []
  );

  return (
    <div className="relative min-h-screen bg-ink text-mist">
      {/* Subtle Scroll-Reactive Ember Particle & Nebula Backdrop */}
      <ScrollBackdrop />

      {/* Subtle Film Grain Overlay */}
      <div className="grain" aria-hidden="true" />

      {/* Opening Loading + START Gate (only on initial root entry) */}
      <AnimatePresence>
        {!hasEntered && <IntroLoader onStart={handleStart} />}
      </AnimatePresence>

      {/* Lightweight non-blocking reveal animation when reloading on #home / #skills / etc. */}
      {showReloadVeil && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[55] bg-ink"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => setShowReloadVeil(false)}
            className="pointer-events-none fixed inset-x-0 top-0 z-[56] h-[2px] origin-left bg-gradient-to-r from-[#ff8a4c] via-ember to-ember-deep"
          />
        </>
      )}

      {/* Fixed Kinetic Header */}
      <Navbar />

      {/* Single-Page Editorial Flow with Sheet-Stacking Transitions */}
      <main className="relative z-10">
        <Hero isRevealed={hasEntered} />
        <TechMarquee />
        <AboutSection />
        <ExperienceEducation />
        <StickyProjects onSelectProject={setSelectedProject} />
        <SkillsMatrix />
        <CertificatesArchive
          onSelectCertificate={setSelectedCertificate}
          isModalOpen={Boolean(
            selectedCertificate || selectedProject || !hasEntered
          )}
        />
      </main>

      <ContactFooter />

      {/* Floating Circular Arcade Shortcut — follows scroll until right before TRexGame */}
      <ArcadeFloatingButton
        isVisible={Boolean(
          hasEntered && !selectedProject && !selectedCertificate
        )}
      />

      {/* Case Study & Credential Detail Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseProject}
      />
      <CertificateDetailModal
        certificate={selectedCertificate}
        onClose={handleCloseCertificate}
      />
    </div>
  );
}

export default App;
