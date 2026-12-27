export interface FeatureItem {
  number: string;
  title: string;
  description: string;
  detail: string;
  wide?: boolean;
  icon: 'layers' | 'scissors' | 'audio' | 'palette' | 'type' | 'export';
}

export interface ScreenshotItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export const APP_META = {
  name: 'FLEX STUDIO',
  creator: 'Veyrion',
  version: '0.7.0',
  minAndroid: 'Android 7.0+ (API 24)',
  targetAndroid: 'Android 14 (API 34)',
  license: 'AGPL-3.0-only',
  year: 2026,
  copyright: 'Copyright © 2026 FLEX STUDIO',
  apkPath: '/downloads/FLEX-STUDIO-v0.7.0.apk',
  apkFileName: 'FLEX-STUDIO-v0.7.0.apk',
  formats: 'MP4 (H.264 + AAC) · WAV · M4A',
};

export const APP_SPECS = [
  { label: 'Motor de exportación', value: 'MP4 · WAV · M4A' },
  { label: 'Compatibilidad', value: 'Android 7.0+' },
  { label: 'Privacidad', value: '100% sin conexión' },
  { label: 'Formatos de vídeo', value: '16:9 · 9:16 · 1:1' },
];

export const APP_FEATURES: FeatureItem[] = [
  {
    number: '01.',
    title: 'Línea de tiempo multipista real',
    description:
      'Combina clips de vídeo, imágenes en capa (PiP) y pistas de audio independientes en un solo proyecto con zoom táctil, ajuste a cuadrícula y deshacer/rehacer.',
    detail: 'Arrastra bordes para recortar y desliza clips con precisión táctil.',
    wide: true,
    icon: 'layers',
  },
  {
    number: '02.',
    title: 'Corte, división y ritmo',
    description:
      'Divide clips en el cabezal, cierra huecos con borrado en cascada, duplica segmentos, fusiona pistas y crea bucles A-B.',
    detail: 'Incluye marcadores de línea de tiempo y metrónomo integrado.',
    icon: 'scissors',
  },
  {
    number: '03.',
    title: 'Mezcla de audio y grabación',
    description:
      'Graba tu voz directamente desde el micrófono, visualiza ondas de audio en tiempo real y controla volumen, tono, velocidad, panorama y fundidos.',
    detail: 'Presets de audio integrados: velocidad 0.5x/2x, voz grave, fundido y más.',
    icon: 'audio',
  },
  {
    number: '04.',
    title: 'Color, encuadre y transiciones',
    description:
      'Ajusta brillo, contraste y saturación, rota 90°, voltea, recorta y añade transiciones de fundido cruzado o fundido a negro entre clips.',
    detail: 'Presets visuales: Cine, B/N, Vintage, Vívido y Cálido.',
    wide: true,
    icon: 'palette',
  },
  {
    number: '05.',
    title: 'Texto y presentaciones de fotos',
    description:
      'Inserta títulos con tamaño, color, posición y barra de fondo opcional. Crea presentaciones con fotos y efecto de zoom suave.',
    detail: 'Duración editable directamente sobre la línea de tiempo.',
    icon: 'type',
  },
  {
    number: '06.',
    title: 'Exportación directa y modo simple',
    description:
      'Exporta tu proyecto a MP4 (H.264 + AAC) para galería o compartir, o mezcla el audio en WAV sin pérdida y M4A. Activa el modo simple cuando quieras una interfaz más ligera.',
    detail: 'Funciona por completo en tu dispositivo: sin internet ni cuentas.',
    icon: 'export',
  },
];

export const APP_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'timeline',
    title: 'Línea de tiempo multipista',
    caption: 'Control preciso de clips de vídeo, ondas de audio en turquesa, cabezal de reproducción y acceso directo a corte, texto y transiciones.',
    src: '/images/shot-timeline.jpg',
    alt: 'Captura de la línea de tiempo multipista de FLEX STUDIO en modo oscuro',
  },
  {
    id: 'projects',
    title: 'Gestión de proyectos',
    caption: 'Organiza todos tus proyectos de vídeo y audio con búsqueda instantánea, ordenación y miniaturas de alta claridad.',
    src: '/images/shot-projects.jpg',
    alt: 'Captura de la lista de proyectos de FLEX STUDIO',
  },
  {
    id: 'effects',
    title: 'Color, velocidad y presets',
    caption: 'Ajustes de brillo, contraste, saturación y velocidad junto a estilos visuales listos para aplicar en un toque.',
    src: '/images/shot-effects.jpg',
    alt: 'Captura del panel de ajustes de color y presets de FLEX STUDIO',
  },
  {
    id: 'export',
    title: 'Exportación MP4 y formatos',
    caption: 'Elige relación de aspecto 16:9, 9:16 o 1:1, resolución, fotogramas por segundo y exportación limpia a MP4, WAV o M4A.',
    src: '/images/shot-export.jpg',
    alt: 'Captura de la pantalla de exportación MP4 de FLEX STUDIO',
  },
];

export const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Descarga el paquete APK',
    text: 'Pulsa el botón de descarga para obtener FLEX-STUDIO-v0.7.0.apk directamente en tu dispositivo Android.',
  },
  {
    step: '02',
    title: 'Autoriza la instalación',
    text: 'Si Android lo solicita, activa "Permitir desde esta fuente" en los ajustes de tu navegador o gestor de archivos.',
  },
  {
    step: '03',
    title: 'Abre y edita sin cuenta',
    text: 'Instala FLEX STUDIO y crea tu primer proyecto al instante. Todo se procesa en local sin conexión a internet.',
  },
];
