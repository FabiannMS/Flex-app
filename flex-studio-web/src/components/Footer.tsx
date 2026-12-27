import { APP_META } from '../data/appInfo';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070B10] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt={APP_META.name}
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-lg object-cover"
          />
          <div>
            <p className="font-display text-sm font-bold tracking-[0.08em] text-slate-100">
              FLEX <span className="text-teal-400">STUDIO</span>
            </p>
            <p className="text-xs text-slate-500">
              <span>Creador: {APP_META.creator}</span>
              <span className="mx-2 text-slate-700" aria-hidden="true">·</span>
              <span>{APP_META.copyright}</span>
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
          <a href="#inicio" className="transition-colors hover:text-slate-100">
            Inicio
          </a>
          <a href="#funciones" className="transition-colors hover:text-slate-100">
            Funciones
          </a>
          <a href="#capturas" className="transition-colors hover:text-slate-100">
            Capturas
          </a>
          <a href="#descarga" className="transition-colors hover:text-slate-100">
            Descarga
          </a>
        </nav>
      </div>
    </footer>
  );
}
