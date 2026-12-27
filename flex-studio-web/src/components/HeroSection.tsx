import { ArrowDownRight, Download } from 'lucide-react';
import { APP_META, APP_SPECS } from '../data/appInfo';

interface HeroSectionProps {
  onDownloadClick: () => void;
}

export function HeroSection({ onDownloadClick }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-slate-800/70">
      <div className="pointer-events-none absolute inset-0 turquoise-glow" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 studio-grid-bg opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="mb-5 text-xs font-medium tracking-wide text-teal-300/90">
              <span>Versión {APP_META.version}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
              <span>{APP_META.minAndroid}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
              <span>Creado por {APP_META.creator}</span>
            </p>

            <h1
              className="text-4xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem]"
              style={{ textWrap: 'balance' }}
            >
              Edición de vídeo y audio profesional desde tu Android.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[17px]">
              FLEX STUDIO reúne una línea de tiempo multipista, mezcla de audio, grabación de voz,
              ajustes de color, transiciones y exportación en MP4 en una interfaz oscura y directa.
              Todo funciona sin conexión y sin crear cuentas.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onDownloadClick}
                className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-xl bg-teal-400 px-6 py-3.5 text-sm font-semibold text-[#04171A] transition-colors hover:bg-teal-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Descargar APK</span>
              </button>

              <a
                href="#capturas"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-teal-300"
              >
                <span>Ver capturas</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0D131C]">
              <img
                src="/images/hero-showcase.jpg"
                alt="Smartphone mostrando la línea de tiempo multipista oscura con ondas turquesa de FLEX STUDIO"
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B10]/60 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Full-width quiet specification strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-4">
          {APP_SPECS.map((spec) => (
            <div key={spec.label}>
              <p className="font-mono text-sm font-medium text-teal-300 tabular-nums">
                {spec.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{spec.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
