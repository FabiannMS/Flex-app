import { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { APP_META } from '../data/appInfo';

interface DownloadModalProps {
  mode: 'ready' | 'missing' | null;
  onClose: () => void;
}

export function DownloadModal({ mode, onClose }: DownloadModalProps) {
  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Información de descarga del APK"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070B]/85 p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0D131C] p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {mode === 'ready' ? (
              <CheckCircle2 className="h-6 w-6 shrink-0 text-teal-400" aria-hidden="true" />
            ) : (
              <Info className="h-6 w-6 shrink-0 text-teal-400" aria-hidden="true" />
            )}
            <h3 className="text-base font-semibold text-slate-100">
              {mode === 'ready' ? 'Descarga iniciada' : 'APK listo para vincular'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'ready' ? (
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Se está descargando <span className="font-mono text-teal-300">{APP_META.apkFileName}</span>.
            Una vez completado, ábrelo en tu dispositivo Android para iniciar la instalación.
          </p>
        ) : (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
            <p>
              El archivo APK compilado aún no se ha colocado en esta web. Para habilitar la
              descarga directa, copia tu APK compilado en:
            </p>
            <p className="overflow-x-auto rounded-lg border border-slate-800 bg-[#070B10] px-3 py-2.5 font-mono text-xs text-teal-300">
              flex-studio-web/public/downloads/{APP_META.apkFileName}
            </p>
            <p className="text-xs text-slate-400">
              En cuanto esté en esa carpeta, este botón lo descargará automáticamente con el nombre{' '}
              <span className="font-mono text-slate-300">{APP_META.apkFileName}</span>.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-teal-400 px-5 py-2 text-xs font-semibold text-[#04171A] transition-colors hover:bg-teal-300"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
