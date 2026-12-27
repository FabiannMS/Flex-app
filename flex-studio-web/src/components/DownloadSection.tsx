import { Download, ShieldCheck, Smartphone, WifiOff } from 'lucide-react';
import { APP_META, INSTALL_STEPS } from '../data/appInfo';

interface DownloadSectionProps {
  onDownloadClick: () => void;
  checking: boolean;
}

export function DownloadSection({ onDownloadClick, checking }: DownloadSectionProps) {
  return (
    <section id="descarga" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl border border-teal-500/25 bg-[#0D131C]">
          <div className="grid gap-10 p-8 lg:grid-cols-12 lg:p-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src="/images/logo.png"
                    alt={APP_META.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-display text-lg font-bold tracking-[0.06em] text-slate-50">
                      FLEX <span className="text-teal-400">STUDIO</span>
                    </p>
                    <p className="text-xs text-slate-400">
                      <span>Versión {APP_META.version}</span>
                      <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                      <span>Creador: {APP_META.creator}</span>
                    </p>
                  </div>
                </div>

                <h2
                  className="mt-7 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Descarga FLEX STUDIO para Android.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
                  Instala el archivo APK directamente en tu teléfono y empieza a editar vídeo y
                  audio en cuestión de minutos. Sin suscripciones, sin cuentas y sin enviar tus
                  archivos a servidores externos.
                </p>

                <div className="mt-7 grid gap-4 text-xs text-slate-300 sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <span>{APP_META.minAndroid}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <WifiOff className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <span>100% sin conexión</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <span>Licencia {APP_META.license}</span>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  disabled={checking}
                  onClick={onDownloadClick}
                  className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-xl bg-teal-400 px-7 py-3.5 text-sm font-semibold text-[#04171A] transition-colors hover:bg-teal-300 disabled:cursor-wait disabled:opacity-75"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{checking ? 'Comprobando archivo…' : `Descargar APK v${APP_META.version}`}</span>
                </button>
                <span className="font-mono text-xs text-slate-500">
                  {APP_META.apkFileName}
                </span>
              </div>
            </div>

            <div className="border-t border-slate-800/90 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="text-sm font-semibold text-slate-100">
                Cómo instalar el APK
              </h3>
              <ol className="mt-6 space-y-6">
                {INSTALL_STEPS.map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="font-mono text-xs font-semibold text-teal-400 tabular-nums pt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-slate-100">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
