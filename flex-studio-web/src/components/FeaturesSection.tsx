import {
  FileVideo,
  Layers,
  Mic2,
  Palette,
  Scissors,
  Type,
} from 'lucide-react';
import { APP_FEATURES, type FeatureItem } from '../data/appInfo';

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  const cls = 'h-5 w-5 text-teal-300';
  switch (icon) {
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'audio':
      return <Mic2 className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'type':
      return <Type className={cls} aria-hidden="true" />;
    case 'export':
      return <FileVideo className={cls} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  return (
    <section id="funciones" className="border-b border-slate-800/70 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-teal-400">
            Capacidades principales
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Todo lo que necesitas para montar un vídeo completo sin depender de la nube.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Diseñado para funcionar con fluidez en el teléfono, con herramientas reales de edición
            de imagen, sonido y exportación directa.
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {APP_FEATURES.map((feature) => (
            <article
              key={feature.number}
              className={`group rounded-2xl border border-slate-800/90 bg-[#0D131C] p-6 transition-colors hover:border-teal-500/40 ${
                feature.wide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10">
                  <FeatureIcon icon={feature.icon} />
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {feature.number}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-100">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
              <p className="mt-4 border-t border-slate-800/80 pt-3.5 text-xs text-teal-300/85">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
