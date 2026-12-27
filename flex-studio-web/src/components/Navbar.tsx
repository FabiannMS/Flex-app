import { Download } from 'lucide-react';
import { APP_META } from '../data/appInfo';

interface NavbarProps {
  onDownloadClick: () => void;
}

export function Navbar({ onDownloadClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B10]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-base font-bold tracking-[0.08em] text-slate-100 transition-opacity hover:opacity-90"
        >
          <img
            src="/images/logo.png"
            alt={APP_META.name}
            referrerPolicy="no-referrer"
            className="h-7 w-7 rounded-lg object-cover"
          />
          <span className="font-display">
            FLEX <span className="text-teal-400">STUDIO</span>
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400">
          <a
            href="#inicio"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-100"
          >
            Inicio
          </a>
          <a
            href="#funciones"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-100"
          >
            Funciones
          </a>
          <a
            href="#capturas"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-100"
          >
            Capturas
          </a>
          <a
            href="#descarga"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-100"
          >
            Descarga
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadClick}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-teal-400 px-4 py-2 text-xs font-semibold text-[#04171A] transition-colors hover:bg-teal-300"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Descargar APK</span>
          </button>
        </div>
      </div>
    </header>
  );
}
