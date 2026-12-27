import { useEffect, useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  ReleaseInstallSection,
  type ReleaseSectionTab,
} from './components/ReleaseInstallSection';
import { ScreenshotGallery } from './components/ScreenshotGallery';
import { ScrollAmbientAura } from './components/ScrollAmbientAura';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { useNoirFlacGithub } from './hooks/useNoirFlacGithub';
import { isHolidaySeason } from './utils/holidayTheme';

export default function App() {
  const [releaseTab, setReleaseTab] = useState<ReleaseSectionTab>('install');
  const github = useNoirFlacGithub();
  const holidayActive = isHolidaySeason();

  useEffect(() => {
    const sizeText = github.apkSizeLabel || '800 KB';
    document.title = `NoirFLAC — Bit-Perfect Hi-Res Audio in ${sizeText}`;
  }, [github.apkSizeLabel]);

  const handleOpenInstallGuide = () => {
    setReleaseTab('install');
    const target = document.getElementById('install');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--m3-bg)] text-[var(--m3-text)]">
      <ScrollAmbientAura />
      {holidayActive && <SnowfallOverlay />}
      <Navbar
        onSelectInstallTab={setReleaseTab}
        downloadUrl={github.apkDownloadUrl}
        versionTag={github.latestTag}
      />

      <main className="relative z-10">
        <HeroSection
          onOpenInstallGuide={handleOpenInstallGuide}
          github={github}
        />
        <CapabilitiesSection />
        <ScreenshotGallery github={github} />
        <ReleaseInstallSection
          activeTab={releaseTab}
          onTabChange={setReleaseTab}
          github={github}
        />
        <FaqSection
          releaseDisplayName={github.releaseDisplayName}
          apkFilename={github.apkFilename}
          apkSizeLabel={github.apkSizeLabel}
        />
      </main>

      <Footer
        downloadUrl={github.apkDownloadUrl}
        repoUrl={github.repoUrl}
        releasesUrl={github.releasesUrl}
        issuesUrl={github.issuesUrl}
      />
      <OfflineIndicator />
    </div>
  );
}
