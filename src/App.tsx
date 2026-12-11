import { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { IntroLoader } from './components/IntroLoader';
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
import type { CertificateItem, ProjectItem } from './types/cv';

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  const handleStart = useCallback(() => setHasEntered(true), []);
  const handleCloseProject = useCallback(() => setSelectedProject(null), []);
  const handleCloseCertificate = useCallback(
    () => setSelectedCertificate(null),
    []
  );

  return (
    <div className="relative min-h-screen bg-ink text-mist">
      {/* Subtle Film Grain Overlay */}
      <div className="grain" aria-hidden="true" />

      {/* Opening Loading + START Gate */}
      <AnimatePresence>
        {!hasEntered && <IntroLoader onStart={handleStart} />}
      </AnimatePresence>

      {/* Fixed Kinetic Header */}
      <Navbar />

      {/* Single-Page Editorial Flow with Sheet-Stacking Transitions */}
      <main>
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
