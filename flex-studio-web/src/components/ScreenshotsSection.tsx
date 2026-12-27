import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { APP_SCREENSHOTS, type ScreenshotItem } from '../data/appInfo';

export function ScreenshotsSection() {
  const [selected, setSelected] = useState<ScreenshotItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="capturas" className="border-b border-slate-800/70 bg-[#090E15] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-teal-400">
              Interfaz en detalle
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Oscuro, limpio y pensado para editar durante horas.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-400">
            Pulsa sobre cualquier captura para verla ampliada.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {APP_SCREENSHOTS.map((shot) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setSelected(shot)}
              className="group flex cursor-pointer flex-col text-left focus-visible:outline-none"
            >
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0D131C] p-2 transition-colors group-hover:border-teal-400/50">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#070B10]/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#070B10]/85 text-teal-300">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>

              <h3 className="mt-4 text-sm font-semibold text-slate-100 transition-colors group-hover:text-teal-300">
                {shot.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {shot.caption}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070B]/90 p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] max-w-md flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0D131C]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3.5">
              <span className="text-sm font-semibold text-slate-100">{selected.title}</span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar captura"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-auto p-3">
              <img
                src={selected.src}
                alt={selected.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full rounded-xl object-contain"
              />
              <p className="px-2 pb-1 pt-3 text-xs leading-relaxed text-slate-400">
                {selected.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
