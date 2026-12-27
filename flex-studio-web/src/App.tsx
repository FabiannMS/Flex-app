import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ScreenshotsSection } from './components/ScreenshotsSection';
import { DownloadSection } from './components/DownloadSection';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { APP_META } from './data/appInfo';

export function App() {
  const [downloadModal, setDownloadModal] = useState<'ready' | 'missing' | null>(null);
  const [checking, setChecking] = useState(false);

  const handleDownload = useCallback(async () => {
    setChecking(true);
    try {
      const response = await fetch(APP_META.apkPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      const isHtmlFallback = contentType.includes('text/html');

      if (response.ok && !isHtmlFallback) {
        const link = document.createElement('a');
        link.href = APP_META.apkPath;
        link.download = APP_META.apkFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDownloadModal('ready');
      } else {
        setDownloadModal('missing');
      }
    } catch {
      setDownloadModal('missing');
    } finally {
      setChecking(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#070B10] text-slate-100">
      <Navbar onDownloadClick={handleDownload} />
      <main>
        <HeroSection onDownloadClick={handleDownload} />
        <FeaturesSection />
        <ScreenshotsSection />
        <DownloadSection onDownloadClick={handleDownload} checking={checking} />
      </main>
      <Footer />
      <DownloadModal mode={downloadModal} onClose={() => setDownloadModal(null)} />
    </div>
  );
}

export default App;
