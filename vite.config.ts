import { defineConfig, type Plugin } from 'vite';
import {
  sallaBuildPlugin,
  sallaDemoPlugin,
  sallaTransformPlugin,
} from '@salla.sa/twilight-bundles/vite-plugins';

interface CoverPreset {
  plaque: string;
  tag1: string;
  tag2: string;
  format: string;
  accent: string;
  motif: 'trophy' | 'board' | 'chart' | 'book' | 'badge';
}

const COVER_PRESETS: Record<string, CoverPreset> = {
  'prod-1': {
    plaque: 'حقيبة اختبارات نافس',
    tag1: 'الابتدائية والمتوسطة',
    tag2: 'للمعلم والمعلمة',
    format: 'متوفرة بصيغة PowerPoint + PDF',
    accent: '#0d6078',
    motif: 'trophy',
  },
  'prod-2': {
    plaque: 'عروض بوربوينت علوم',
    tag1: 'الفصل الدراسي الثاني',
    tag2: 'شرائح تفاعلية جاهزة',
    format: 'متوفرة بصيغة PowerPoint',
    accent: '#0e7490',
    motif: 'board',
  },
  'prod-3': {
    plaque: 'سجل متابعة الطلاب',
    tag1: 'خطط علاجية أسبوعية',
    tag2: 'للمعلم والمعلمة',
    format: 'متوفرة بصيغة Word + PDF',
    accent: '#0f766e',
    motif: 'chart',
  },
  'prod-4': {
    plaque: 'أوراق عمل الرياضيات',
    tag1: 'المرحلة الابتدائية',
    tag2: 'مع نموذج الإجابة',
    format: 'متوفرة بصيغة PDF + Word',
    accent: '#1d4ed8',
    motif: 'book',
  },
  'prod-5': {
    plaque: 'باقة ملفات الإنجاز',
    tag1: 'للمعلمين والإداريين',
    tag2: 'تصميم احترافي قابل للتعديل',
    format: 'متوفرة بصيغة PowerPoint + Word',
    accent: '#0369a1',
    motif: 'badge',
  },
  'prod-6': {
    plaque: 'دفتر التحضير السنوي',
    tag1: 'نسخة مطبوعة فاخرة',
    tag2: 'تنظيم كامل للحصص',
    format: 'إصدار مطبوع محدود',
    accent: '#475569',
    motif: 'book',
  },
  'season-1': {
    plaque: 'مسابقة نافس الوطنية',
    tag1: 'جميع المراحل الدراسية',
    tag2: 'للمعلم والمعلمة',
    format: 'متوفرة بصيغة PowerPoint',
    accent: '#0d6078',
    motif: 'trophy',
  },
  'season-2': {
    plaque: 'ورشة عمل نافس',
    tag1: 'العلوم والرياضيات',
    tag2: 'تطبيق عملي تفاعلي',
    format: 'متوفرة بصيغة PowerPoint',
    accent: '#0e7490',
    motif: 'board',
  },
  'season-3': {
    plaque: 'اختبار قبلي تشخيصي',
    tag1: 'نماذج فورمز جاهزة',
    tag2: 'تحليل فوري للنتائج',
    format: 'متوفرة بصيغة Forms + PDF',
    accent: '#0f766e',
    motif: 'chart',
  },
  'season-4': {
    plaque: 'مراجعة شاملة للمهارات',
    tag1: 'أوراق عمل تأسيسية',
    tag2: 'المرحلة الابتدائية',
    format: 'متوفرة بصيغة Word + PDF',
    accent: '#155e75',
    motif: 'book',
  },
  'season-5': {
    plaque: 'حقيبة الاختبارات النهائية',
    tag1: 'نماذج وإجابات نموذجية',
    tag2: 'جاهزة للطباعة والتعديل',
    format: 'متوفرة بصيغة Word + PDF',
    accent: '#1e3a5f',
    motif: 'badge',
  },
  'cat-1': {
    plaque: 'اختبارات نافس',
    tag1: 'نماذج محاكية ومعتمدة',
    tag2: 'جميع المراحل',
    format: 'قسم الحقائب الرقمية',
    accent: '#0d6078',
    motif: 'trophy',
  },
  'cat-2': {
    plaque: 'عروض بوربوينت',
    tag1: 'دروس تفاعلية متكاملة',
    tag2: 'محدثة للمناهج',
    format: 'ملفات PowerPoint',
    accent: '#0e7490',
    motif: 'board',
  },
  'cat-3': {
    plaque: 'حقائب المعلمين',
    tag1: 'ملفات الإنجاز والتحضير',
    tag2: 'تجهيز فوري',
    format: 'ملفات Word + PowerPoint',
    accent: '#0f766e',
    motif: 'badge',
  },
  'cat-4': {
    plaque: 'أوراق العمل',
    tag1: 'تدريبات وأنشطة صفية',
    tag2: 'مع نماذج الحل',
    format: 'ملفات PDF + Word',
    accent: '#155e75',
    motif: 'book',
  },
  'cat-5': {
    plaque: 'السجلات والخطط',
    tag1: 'متابعة وخطط علاجية',
    tag2: 'جاهزة للطباعة',
    format: 'ملفات Word + Excel',
    accent: '#1e3a5f',
    motif: 'chart',
  },
  'cat-6': {
    plaque: 'الباقات الشاملة',
    tag1: 'وفر حتى 40%',
    tag2: 'مجموعة متكاملة للفصل',
    format: 'باقات رقمية شاملة',
    accent: '#0c4a6e',
    motif: 'trophy',
  },
};

function renderMotifVector(motif: CoverPreset['motif'], accent: string): string {
  switch (motif) {
    case 'trophy':
      return `<g transform="translate(240, 178)">
        <circle cx="60" cy="64" r="56" fill="#ffffff" fill-opacity="0.88" stroke="${accent}" stroke-opacity="0.18" stroke-width="2"/>
        <path d="M40 34h40v22c0 12-9 22-20 22s-20-10-20-22V34z" fill="#fbbf24" stroke="#00384d" stroke-width="3"/>
        <path d="M40 40H28c0 14 6 20 12 20M80 40h12c0 14-6 20-12 20" fill="none" stroke="#00384d" stroke-width="3" stroke-linecap="round"/>
        <path d="M60 78v14M44 92h32" stroke="#00384d" stroke-width="4" stroke-linecap="round"/>
      </g>`;
    case 'chart':
      return `<g transform="translate(230, 178)">
        <rect x="6" y="10" width="128" height="96" rx="14" fill="#ffffff" stroke="${accent}" stroke-width="3"/>
        <rect x="24" y="64" width="16" height="24" rx="4" fill="#38bdf8"/>
        <rect x="48" y="48" width="16" height="40" rx="4" fill="${accent}"/>
        <rect x="72" y="34" width="16" height="54" rx="4" fill="#0f766e"/>
        <rect x="96" y="24" width="16" height="64" rx="4" fill="#00384d"/>
        <path d="M24 44 L54 32 L80 24 L110 16" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      </g>`;
    case 'board':
      return `<g transform="translate(226, 180)">
        <rect x="8" y="10" width="132" height="88" rx="12" fill="#ffffff" stroke="${accent}" stroke-width="3"/>
        <rect x="26" y="28" width="56" height="10" rx="5" fill="${accent}"/>
        <rect x="26" y="48" width="96" height="8" rx="4" fill="#94a3b8"/>
        <rect x="26" y="64" width="76" height="8" rx="4" fill="#cbd5e1"/>
        <path d="M56 98l-10 16M92 98l10 16" stroke="#00384d" stroke-width="3.5" stroke-linecap="round"/>
      </g>`;
    case 'badge':
      return `<g transform="translate(240, 178)">
        <rect x="16" y="14" width="88" height="94" rx="12" fill="#ffffff" stroke="${accent}" stroke-width="3"/>
        <path d="M34 40h52M34 56h52M34 72h34" stroke="#00384d" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="88" cy="86" r="20" fill="#0f766e" stroke="#ffffff" stroke-width="3"/>
        <path d="M80 86l5 5 11-11" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
    default:
      return `<g transform="translate(234, 178)">
        <rect x="18" y="12" width="96" height="96" rx="12" fill="#ffffff" stroke="${accent}" stroke-width="3"/>
        <path d="M36 38h60M36 54h60M36 70h42M36 86h48" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="94" cy="86" r="6" fill="#f59e0b"/>
      </g>`;
  }
}

function renderDemoArtSvg(slug: string): string {
  if (slug.startsWith('banner-bg')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 560" width="1400" height="560">
  <defs>
    <linearGradient id="bg-motion" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#051c2c"/>
      <stop offset="50%" stop-color="#0a3b52"/>
      <stop offset="100%" stop-color="#0f5c6e"/>
    </linearGradient>
    <radialGradient id="glow-a" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1400" height="560" fill="url(#bg-motion)"/>
  <circle cx="320" cy="180" r="240" fill="url(#glow-a)">
    <animate attributeName="cx" values="280;440;280" dur="8s" repeatCount="indefinite"/>
  </circle>
  <circle cx="1080" cy="360" r="260" fill="url(#glow-a)">
    <animate attributeName="cy" values="380;220;380" dur="9s" repeatCount="indefinite"/>
  </circle>
  <g stroke="#bae6fd" stroke-opacity="0.16" stroke-width="1.5" fill="none">
    <circle cx="700" cy="280" r="190" stroke-dasharray="10 10">
      <animateTransform attributeName="transform" type="rotate" from="0 700 280" to="360 700 280" dur="28s" repeatCount="indefinite"/>
    </circle>
    <circle cx="700" cy="280" r="270" stroke-dasharray="6 14">
      <animateTransform attributeName="transform" type="rotate" from="360 700 280" to="0 700 280" dur="36s" repeatCount="indefinite"/>
    </circle>
  </g>
</svg>`;
  }

  if (slug.startsWith('backdrop')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" width="1600" height="720">
  <defs>
    <linearGradient id="bg-backdrop" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#001c2e"/>
      <stop offset="52%" stop-color="#00354f"/>
      <stop offset="100%" stop-color="#0a5c70"/>
    </linearGradient>
    <pattern id="grid-backdrop" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1600" height="720" fill="url(#bg-backdrop)"/>
  <rect width="1600" height="720" fill="url(#grid-backdrop)"/>
  <circle cx="240" cy="140" r="240" fill="#38bdf8" fill-opacity="0.12"/>
  <circle cx="1360" cy="560" r="280" fill="#5eead4" fill-opacity="0.11"/>
  <path d="M0 540 C 320 430, 560 650, 920 500 C 1220 370, 1420 510, 1600 440 L 1600 720 L 0 720 Z" fill="#00121f" fill-opacity="0.34"/>
  <path d="M0 610 C 380 510, 740 680, 1120 560 C 1340 490, 1490 560, 1600 520 L 1600 720 L 0 720 Z" fill="#ffffff" fill-opacity="0.04"/>
  <rect x="110" y="96" width="180" height="180" rx="32" transform="rotate(-12 200 186)" fill="none" stroke="#7dd3fc" stroke-opacity="0.2" stroke-width="2"/>
  <rect x="1310" y="110" width="150" height="150" rx="28" transform="rotate(15 1385 185)" fill="none" stroke="#99f6e4" stroke-opacity="0.2" stroke-width="2"/>
</svg>`;
  }

  if (slug.startsWith('banner')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
  <defs>
    <linearGradient id="bn-sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f2f8fb"/>
      <stop offset="100%" stop-color="#d8eaf2"/>
    </linearGradient>
    <linearGradient id="bn-plaque" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#002840"/>
      <stop offset="100%" stop-color="#0d5b73"/>
    </linearGradient>
  </defs>
  <rect width="960" height="600" fill="url(#bn-sky)"/>
  <path d="M0 440 Q 480 370 960 450 L 960 600 L 0 600 Z" fill="#0d5b73"/>
  <rect x="130" y="70" width="700" height="110" rx="18" fill="url(#bn-plaque)"/>
  <rect x="142" y="82" width="676" height="86" rx="12" fill="none" stroke="#bae6fd" stroke-opacity="0.35" stroke-width="1.5"/>
  <text x="480" y="138" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Tahoma, sans-serif" font-size="40" font-weight="800">الباقة التعليمية الشاملة</text>
  <rect x="210" y="218" width="240" height="165" rx="16" fill="#ffffff" stroke="#0d5b73" stroke-opacity="0.25" stroke-width="2"/>
  <rect x="510" y="218" width="240" height="165" rx="16" fill="#ffffff" stroke="#0d5b73" stroke-opacity="0.25" stroke-width="2"/>
  <rect x="246" y="254" width="120" height="14" rx="7" fill="#0d5b73"/>
  <rect x="246" y="284" width="168" height="10" rx="5" fill="#94a3b8"/>
  <rect x="246" y="308" width="136" height="10" rx="5" fill="#cbd5e1"/>
  <rect x="546" y="254" width="120" height="14" rx="7" fill="#0f766e"/>
  <rect x="546" y="284" width="168" height="10" rx="5" fill="#94a3b8"/>
  <rect x="546" y="308" width="136" height="10" rx="5" fill="#cbd5e1"/>
  <text x="480" y="532" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Tahoma, sans-serif" font-size="26" font-weight="700">أكثر من 120 ملفًا بصيغ PowerPoint و Word و PDF</text>
</svg>`;
  }

  const preset = COVER_PRESETS[slug] ?? {
    plaque: 'حقيبة تعليمية رقمية',
    tag1: 'جاهزة للتعديل والطباعة',
    tag2: 'للمعلم والمعلمة',
    format: 'متوفرة بصيغة PowerPoint + PDF',
    accent: '#0d6078',
    motif: 'book' as const,
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <linearGradient id="sky-${slug}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f3f8fb"/>
      <stop offset="100%" stop-color="#d7e9f2"/>
    </linearGradient>
    <linearGradient id="plaque-${slug}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#002840"/>
      <stop offset="100%" stop-color="${preset.accent}"/>
    </linearGradient>
    <pattern id="grid-${slug}" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#00384d" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="600" height="600" fill="url(#sky-${slug})"/>
  <rect width="600" height="600" fill="url(#grid-${slug})"/>
  <circle cx="95" cy="95" r="72" fill="#ffffff" fill-opacity="0.45"/>
  <rect x="470" y="26" width="102" height="36" rx="10" fill="#ffffff" fill-opacity="0.88" stroke="${preset.accent}" stroke-opacity="0.2"/>
  <text x="521" y="50" text-anchor="middle" fill="#002840" font-family="Segoe UI, Tahoma, sans-serif" font-size="16" font-weight="800">نَظْم</text>
  <rect x="64" y="84" width="472" height="74" rx="14" fill="url(#plaque-${slug})"/>
  <rect x="72" y="92" width="456" height="58" rx="10" fill="none" stroke="#bae6fd" stroke-opacity="0.4" stroke-width="1.5"/>
  <text x="300" y="131" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Tahoma, sans-serif" font-size="28" font-weight="800">${preset.plaque}</text>
  ${renderMotifVector(preset.motif, preset.accent)}
  <rect x="128" y="330" width="344" height="44" rx="12" fill="#0f4c63"/>
  <text x="300" y="358" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Tahoma, sans-serif" font-size="19" font-weight="700">${preset.tag1}</text>
  <rect x="158" y="388" width="284" height="40" rx="12" fill="#1e293b"/>
  <text x="300" y="414" text-anchor="middle" fill="#f8fafc" font-family="Segoe UI, Tahoma, sans-serif" font-size="17" font-weight="700">${preset.tag2}</text>
  <path d="M0 492 Q 300 442 600 492 L 600 600 L 0 600 Z" fill="${preset.accent}"/>
  <path d="M0 510 Q 300 464 600 510 L 600 600 L 0 600 Z" fill="#002840" fill-opacity="0.45"/>
  <text x="300" y="556" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Tahoma, sans-serif" font-size="19" font-weight="700">${preset.format}</text>
</svg>`;
}

function devPreviewMiddleware(): Plugin {
  return {
    name: 'salla-dev-preview-middleware',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const incoming = req as { url?: string };
        const rawUrl = incoming.url || '';

        if (/^\/@fs[A-Za-z]:/.test(rawUrl)) {
          incoming.url = `/@fs/${rawUrl.slice(4)}`;
        }

        const artMatch = rawUrl.match(/^\/__demo-art\/([A-Za-z0-9_-]+)\.svg(?:\?.*)?$/);
        if (artMatch) {
          const svg = renderDemoArtSvg(artMatch[1]);
          const writable = res as {
            statusCode: number;
            setHeader: (name: string, val: string) => void;
            end: (body: string) => void;
          };
          writable.statusCode = 200;
          writable.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
          writable.setHeader('Cache-Control', 'no-store');
          writable.end(svg);
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [devPreviewMiddleware(), sallaTransformPlugin(), sallaBuildPlugin(), sallaDemoPlugin()],
});
