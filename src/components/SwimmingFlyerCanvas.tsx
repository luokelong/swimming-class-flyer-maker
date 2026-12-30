import React from 'react';
import type {
  FlyerFormState,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line-art flyer for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1A1A1A]', 'bg-[#737373]'],
  },
  {
    id: 'aqua-poolside',
    name: 'Aqua Poolside',
    description: 'Teal swimmer, slate-navy shapes & cool off-white paper',
    isPro: true,
    swatchClasses: ['bg-[#F4F7F9]', 'bg-[#3EC1BA]', 'bg-[#1F3D4B]'],
  },
  {
    id: 'coral-summer',
    name: 'Coral Summer',
    description: 'Warm ivory paper with bright coral, aqua waves & navy',
    isPro: true,
    swatchClasses: ['bg-[#FDF7F2]', 'bg-[#F06E5B]', 'bg-[#1B3249]'],
  },
  {
    id: 'classic-navy',
    name: 'Classic Navy',
    description: 'Royal navy, pool blue waves & warm gold price callout',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#2B7BB9]', 'bg-[#D9A441]'],
  },
];

interface FlyerVectorPalette {
  isOutlineStyle: boolean;
  pageFill: string;
  blobFill: string;
  blobStroke: string | null;
  blobShadowFill: string;
  blobShadowStroke: string | null;
  headingFill: string;
  bodyFill: string;
  mutedFill: string;
  skinFill: string;
  skinStroke: string | null;
  hairFill: string;
  swimsuitFill: string;
  swimsuitStroke: string | null;
  detailStroke: string;
  waterStroke: string;
  leafStroke: string;
  sparkleDarkStroke: string;
  sparkleLightStroke: string;
  starburstFill: string;
  crossFill: string;
  pebbleFill: string;
  pebbleDotFill: string;
  ctaFill: string;
  ctaStroke: string | null;
  ctaTextFill: string;
  badgeFill: string;
  badgeStroke: string | null;
  badgeTextFill: string;
  displayFont: string;
  bodyFont: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'aqua-poolside': {
    isOutlineStyle: false,
    pageFill: '#F4F7F9',
    blobFill: '#1F3D4B',
    blobStroke: null,
    blobShadowFill: '#BCC7CF',
    blobShadowStroke: null,
    headingFill: '#1F3D4B',
    bodyFill: '#24414F',
    mutedFill: '#45616E',
    skinFill: '#ECC9A3',
    skinStroke: null,
    hairFill: '#223D4B',
    swimsuitFill: '#3DBFB8',
    swimsuitStroke: null,
    detailStroke: '#223D4B',
    waterStroke: '#42C2BC',
    leafStroke: '#45C0B8',
    sparkleDarkStroke: '#264554',
    sparkleLightStroke: '#F4F7F9',
    starburstFill: '#5BAEE8',
    crossFill: '#4CC6BE',
    pebbleFill: '#F4F7F9',
    pebbleDotFill: '#1F3D4B',
    ctaFill: '#2D4D5E',
    ctaStroke: null,
    ctaTextFill: '#F8FAFC',
    badgeFill: '#4EC8C3',
    badgeStroke: null,
    badgeTextFill: '#183744',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
  },
  'ink-saver': {
    isOutlineStyle: true,
    pageFill: '#FFFFFF',
    blobFill: '#F7F8F9',
    blobStroke: '#262626',
    blobShadowFill: '#FFFFFF',
    blobShadowStroke: '#B5B5B5',
    headingFill: '#111111',
    bodyFill: '#262626',
    mutedFill: '#525252',
    skinFill: '#FFFFFF',
    skinStroke: '#1A1A1A',
    hairFill: '#1F1F1F',
    swimsuitFill: '#E8E8E8',
    swimsuitStroke: '#1A1A1A',
    detailStroke: '#111111',
    waterStroke: '#333333',
    leafStroke: '#444444',
    sparkleDarkStroke: '#222222',
    sparkleLightStroke: '#222222',
    starburstFill: '#404040',
    crossFill: '#595959',
    pebbleFill: '#FFFFFF',
    pebbleDotFill: '#222222',
    ctaFill: '#FFFFFF',
    ctaStroke: '#111111',
    ctaTextFill: '#111111',
    badgeFill: '#FFFFFF',
    badgeStroke: '#111111',
    badgeTextFill: '#111111',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
  },
  'coral-summer': {
    isOutlineStyle: false,
    pageFill: '#FDF7F2',
    blobFill: '#1B3249',
    blobStroke: null,
    blobShadowFill: '#E2D0C3',
    blobShadowStroke: null,
    headingFill: '#1B3249',
    bodyFill: '#2B3F54',
    mutedFill: '#5A6775',
    skinFill: '#EFC6A0',
    skinStroke: null,
    hairFill: '#1B3249',
    swimsuitFill: '#F06E5B',
    swimsuitStroke: null,
    detailStroke: '#1B3249',
    waterStroke: '#4BB5B8',
    leafStroke: '#E8836B',
    sparkleDarkStroke: '#1B3249',
    sparkleLightStroke: '#FDF7F2',
    starburstFill: '#F4A261',
    crossFill: '#4BB5B8',
    pebbleFill: '#FDF7F2',
    pebbleDotFill: '#1B3249',
    ctaFill: '#1B3249',
    ctaStroke: null,
    ctaTextFill: '#FDF7F2',
    badgeFill: '#F06E5B',
    badgeStroke: null,
    badgeTextFill: '#FFFFFF',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
  },
  'classic-navy': {
    isOutlineStyle: false,
    pageFill: '#FFFFFF',
    blobFill: '#183153',
    blobStroke: null,
    blobShadowFill: '#CBD8E6',
    blobShadowStroke: null,
    headingFill: '#183153',
    bodyFill: '#253D5E',
    mutedFill: '#506785',
    skinFill: '#EBC8A4',
    skinStroke: null,
    hairFill: '#183153',
    swimsuitFill: '#2B7BB9',
    swimsuitStroke: null,
    detailStroke: '#183153',
    waterStroke: '#2B7BB9',
    leafStroke: '#3C88C4',
    sparkleDarkStroke: '#183153',
    sparkleLightStroke: '#FFFFFF',
    starburstFill: '#D9A441',
    crossFill: '#6BA7D6',
    pebbleFill: '#FFFFFF',
    pebbleDotFill: '#183153',
    ctaFill: '#183153',
    ctaStroke: null,
    ctaTextFill: '#FFFFFF',
    badgeFill: '#D9A441',
    badgeStroke: null,
    badgeTextFill: '#142844',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
  },
};

function wrapLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (lines.length === maxLines) {
      break;
    }

    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else if (!current) {
      lines.push(word.slice(0, maxCharsPerLine));
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  } else if (current && lines.length === maxLines) {
    const lastIdx = maxLines - 1;
    const base = lines[lastIdx];
    lines[lastIdx] =
      base.length >= maxCharsPerLine - 1
        ? `${base.slice(0, maxCharsPerLine - 1).trimEnd()}…`
        : `${base}…`;
  }

  return lines;
}

function getHeadlineFontSize(line1: string, line2: string): number {
  const longest = Math.max(line1.trim().length, line2.trim().length);
  if (longest <= 9) return 58;
  if (longest <= 12) return 49;
  if (longest <= 15) return 41;
  return 34;
}

function getPriceFontSize(amount: string): number {
  const len = amount.trim().length;
  if (len <= 3) return 38;
  if (len <= 5) return 31;
  if (len <= 7) return 24;
  return 19;
}

function renderSparkle(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  stroke: string,
  strokeWidth = 2.6
) {
  const d = [
    `M ${cx} ${cy - ry}`,
    `Q ${cx} ${cy} ${cx + rx} ${cy}`,
    `Q ${cx} ${cy} ${cx} ${cy + ry}`,
    `Q ${cx} ${cy} ${cx - rx} ${cy}`,
    `Q ${cx} ${cy} ${cx} ${cy - ry}`,
    'Z',
  ].join(' ');

  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export interface SwimmingFlyerCanvasProps {
  form: FlyerFormState;
  paper: PaperConfig;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function SwimmingFlyerCanvas({
  form,
  paper,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: SwimmingFlyerCanvasProps) {
  const palette = THEME_PALETTES[form.themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === form.themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt: w, heightPt: h } = paper;
  const isA4 = paper.id === 'a4';
  const sx = w / 612;
  const sy = h / 792;

  const safeLeft = isA4 ? 48 : 52;
  const safeRight = w - (isA4 ? 48 : 52);

  const socialHandle = form.socialHandle.trim();
  const headlineLine1 = form.headlineLine1.trim() || 'Swimming';
  const headlineLine2 = form.headlineLine2.trim();
  const headlineSize = getHeadlineFontSize(headlineLine1, headlineLine2);
  const headlineLeading = Math.round(headlineSize * 1.03);

  const registrationHeading = form.registrationHeading.trim().toUpperCase();
  const eventDate = form.eventDate.trim();
  const addressLine1 = form.addressLine1.trim();
  const addressLine2 = form.addressLine2.trim();

  const descriptionLines = wrapLines(
    form.description,
    form.showPriceBadge ? 42 : 58,
    5
  );
  const ctaLabel = form.ctaLabel.trim().toUpperCase();
  const website = form.website.trim();

  const pricePrefix = form.pricePrefix.trim().toUpperCase();
  const priceAmount = form.priceAmount.trim() || '$70';
  const pricePeriod = form.pricePeriod.trim().toUpperCase();
  const priceAmountSize = getPriceFontSize(priceAmount);

  // Vertical layout anchors adapted cleanly for US Letter (612x792) and A4 (595.28x841.89)
  const socialY = isA4 ? 72 : 66;
  const headlineStartY = isA4 ? 156 : 146;
  const regStartY = isA4 ? 286 : 264;
  const swimmerShiftY = isA4 ? 28 : 0;
  const descStartY = isA4 ? 600 : 562;
  const descLineHeight = 20;
  const ctaY = descStartY + Math.max(descriptionLines.length, 2) * descLineHeight + 12;
  const ctaWidth = Math.min(208, Math.max(138, ctaLabel.length * 10.5 + 48));
  const websiteY = ctaLabel ? ctaY + 62 : descStartY + Math.max(descriptionLines.length, 1) * descLineHeight + 28;

  // Circular price badge coordinates
  const badgeCx = w - 122 * sx;
  const badgeCy = h - 186 * sy;
  const badgeR = 62;

  const aspectClass = isA4 ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const ariaTitle = [headlineLine1, headlineLine2].filter(Boolean).join(' ');

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${ariaTitle || 'Swimming Class'} Flyer`}
      >
        {/* Full-bleed paper background */}
        <rect x={0} y={0} width={w} height={h} fill={palette.pageFill} />

        {/* ============================================================ */}
        {/* TOP-RIGHT ORGANIC BLOB + SHADOW LAYER (bounded to [0,w]x[0,h]) */}
        {/* ============================================================ */}
        <g>
          <path
            d={`M ${w * 0.618} 0 C ${w * 0.635} ${h * 0.045}, ${w * 0.72} ${h * 0.072}, ${w * 0.79} ${h * 0.095} C ${w * 0.855} ${h * 0.122}, ${w * 0.885} ${h * 0.165}, ${w * 0.945} ${h * 0.145} C ${w * 0.975} ${h * 0.135}, ${w * 0.99} ${h * 0.128}, ${w} ${h * 0.124} L ${w} 0 Z`}
            fill={palette.blobShadowFill}
            stroke={palette.blobShadowStroke ?? 'none'}
            strokeWidth={palette.blobShadowStroke ? 1 : 0}
          />
          <path
            d={`M ${w * 0.64} 0 C ${w * 0.62} ${h * 0.048}, ${w * 0.655} ${h * 0.088}, ${w * 0.745} ${h * 0.092} C ${w * 0.83} ${h * 0.095}, ${w * 0.88} ${h * 0.105}, ${w * 0.94} ${h * 0.122} C ${w * 0.968} ${h * 0.13}, ${w * 0.988} ${h * 0.124}, ${w} ${h * 0.118} L ${w} 0 Z`}
            fill={palette.blobFill}
            stroke={palette.blobStroke ?? 'none'}
            strokeWidth={palette.blobStroke ? 1.4 : 0}
          />
        </g>

        {/* ============================================================ */}
        {/* TOP DECORATIONS: STARBURST, X, AND BOTANICAL LEAF SPRIG      */}
        {/* ============================================================ */}
        {form.showDecorations ? (
          <g>
            {/* Top-left sky-blue starburst (clamped to y >= 0) */}
            <g
              stroke={palette.starburstFill}
              strokeWidth={8.5}
              strokeLinecap="round"
            >
              <line x1={88 * sx} y1={0} x2={90 * sx} y2={42} />
              <line x1={62 * sx} y1={24} x2={114 * sx} y2={0} />
              <line x1={66 * sx} y1={0} x2={112 * sx} y2={28} />
            </g>

            {/* Small top mint X */}
            <g
              stroke={palette.crossFill}
              strokeWidth={6.5}
              strokeLinecap="round"
            >
              <line x1={150 * sx} y1={0} x2={166 * sx} y2={16} />
              <line x1={166 * sx} y1={0} x2={150 * sx} y2={16} />
            </g>

            {/* Top-center botanical outline leaf sprig */}
            <g
              fill="none"
              stroke={palette.leafStroke}
              strokeWidth={2.1}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Main curved stem from top-right blob leftwards */}
              <path
                d={`M ${w * 0.64} ${h * 0.052} Q ${w * 0.49} ${h * 0.015}, ${w * 0.345} ${h * 0.032}`}
              />
              {/* Tip leaf */}
              <path
                d={`M ${w * 0.348} ${h * 0.032} Q ${w * 0.32} ${h * 0.018}, ${w * 0.296} ${h * 0.035} Q ${w * 0.322} ${h * 0.049}, ${w * 0.348} ${h * 0.032} Z`}
              />
              {/* Lower leaves hanging down */}
              <path
                d={`M ${w * 0.415} ${h * 0.026} Q ${w * 0.375} ${h * 0.052}, ${w * 0.374} ${h * 0.088} Q ${w * 0.415} ${h * 0.068}, ${w * 0.415} ${h * 0.026} Z`}
              />
              <path
                d={`M ${w * 0.478} ${h * 0.024} Q ${w * 0.44} ${h * 0.055}, ${w * 0.452} ${h * 0.086} Q ${w * 0.486} ${h * 0.062}, ${w * 0.478} ${h * 0.024} Z`}
              />
              <path
                d={`M ${w * 0.535} ${h * 0.029} Q ${w * 0.498} ${h * 0.06}, ${w * 0.506} ${h * 0.095} Q ${w * 0.542} ${h * 0.072}, ${w * 0.535} ${h * 0.029} Z`}
              />
              <path
                d={`M ${w * 0.588} ${h * 0.039} Q ${w * 0.542} ${h * 0.068}, ${w * 0.532} ${h * 0.105} Q ${w * 0.58} ${h * 0.085}, ${w * 0.588} ${h * 0.039} Z`}
              />
              {/* Upper leaves kissing top margin */}
              <path
                d={`M ${w * 0.435} ${h * 0.024} Q ${w * 0.412} ${h * 0.008}, ${w * 0.388} ${h * 0.002} Q ${w * 0.405} ${h * 0.02}, ${w * 0.435} ${h * 0.024} Z`}
              />
              <path
                d={`M ${w * 0.502} ${h * 0.024} Q ${w * 0.482} ${h * 0.008}, ${w * 0.46} ${h * 0.002} Q ${w * 0.476} ${h * 0.02}, ${w * 0.502} ${h * 0.024} Z`}
              />
              <path
                d={`M ${w * 0.562} ${h * 0.032} Q ${w * 0.545} ${h * 0.014}, ${w * 0.525} ${h * 0.004} Q ${w * 0.54} ${h * 0.024}, ${w * 0.562} ${h * 0.032} Z`}
              />
            </g>
          </g>
        ) : null}

        {/* ============================================================ */}
        {/* LEFT ORGANIC BACKDROP BLOB + SHADOW LAYER                    */}
        {/* ============================================================ */}
        <g transform={`translate(0, ${swimmerShiftY})`}>
          <path
            d={`M 0 ${244 * sx} C ${40 * sx} ${245 * sx}, ${54 * sx} ${290 * sx}, ${88 * sx} ${296 * sx} C ${142 * sx} ${304 * sx}, ${188 * sx} ${288 * sx}, ${222 * sx} ${344 * sx} C ${252 * sx} ${394 * sx}, ${246 * sx} ${468 * sx}, ${196 * sx} ${508 * sx} C ${152 * sx} ${544 * sx}, ${98 * sx} ${522 * sx}, ${44 * sx} ${544 * sx} C ${24 * sx} ${552 * sx}, ${10 * sx} ${552 * sx}, 0 ${550 * sx} Z`}
            fill={palette.blobShadowFill}
            stroke={palette.blobShadowStroke ?? 'none'}
            strokeWidth={palette.blobShadowStroke ? 1 : 0}
          />
          <path
            d={`M 0 ${288 * sx} C ${26 * sx} ${305 * sx}, ${64 * sx} ${322 * sx}, ${102 * sx} ${296 * sx} C ${134 * sx} ${274 * sx}, ${164 * sx} ${262 * sx}, ${186 * sx} ${284 * sx} C ${224 * sx} ${320 * sx}, ${246 * sx} ${392 * sx}, ${232 * sx} ${452 * sx} C ${216 * sx} ${510 * sx}, ${150 * sx} ${526 * sx}, ${94 * sx} ${528 * sx} C ${54 * sx} ${530 * sx}, ${26 * sx} ${552 * sx}, 0 ${552 * sx} Z`}
            fill={palette.blobFill}
            stroke={palette.blobStroke ?? 'none'}
            strokeWidth={palette.blobStroke ? 1.4 : 0}
          />

          {/* Left-blob white four-point sparkles */}
          {form.showDecorations ? (
            <g>
              {renderSparkle(30 * sx, 438 * sx, 16 * sx, 22 * sx, palette.sparkleLightStroke, 2.4)}
              {renderSparkle(72 * sx, 464 * sx, 21 * sx, 27 * sx, palette.sparkleLightStroke, 2.6)}
              {renderSparkle(40 * sx, 484 * sx, 12 * sx, 15 * sx, palette.sparkleLightStroke, 2.2)}
            </g>
          ) : null}
        </g>

        {/* ============================================================ */}
        {/* LOWER-RIGHT ORGANIC CORNER BLOB + SHADOW LAYER + DOODLES     */}
        {/* ============================================================ */}
        <g>
          <path
            d={`M ${w * 0.625} ${h} C ${w * 0.578} ${h * 0.94}, ${w * 0.585} ${h * 0.892}, ${w * 0.655} ${h * 0.858} C ${w * 0.708} ${h * 0.832}, ${w * 0.735} ${h * 0.79}, ${w * 0.785} ${h * 0.745} C ${w * 0.845} ${h * 0.705}, ${w * 0.935} ${h * 0.715}, ${w} ${h * 0.728} L ${w} ${h} Z`}
            fill={palette.blobShadowFill}
            stroke={palette.blobShadowStroke ?? 'none'}
            strokeWidth={palette.blobShadowStroke ? 1 : 0}
          />
          <path
            d={`M ${w * 0.635} ${h} C ${w * 0.64} ${h * 0.955}, ${w * 0.688} ${h * 0.875}, ${w * 0.712} ${h * 0.818} C ${w * 0.738} ${h * 0.755}, ${w * 0.805} ${h * 0.72}, ${w * 0.892} ${h * 0.718} C ${w * 0.938} ${h * 0.717}, ${w * 0.974} ${h * 0.724}, ${w} ${h * 0.732} L ${w} ${h} Z`}
            fill={palette.blobFill}
            stroke={palette.blobStroke ?? 'none'}
            strokeWidth={palette.blobStroke ? 1.4 : 0}
          />

          {/* Lower-right decorative doodles */}
          {form.showDecorations ? (
            <g>
              {/* White organic pebble #1 */}
              <ellipse
                cx={w * 0.834}
                cy={h * 0.862}
                rx={12.5}
                ry={11}
                fill={palette.pebbleFill}
                stroke={palette.isOutlineStyle ? palette.detailStroke : 'none'}
                strokeWidth={palette.isOutlineStyle ? 1.3 : 0}
              />
              <circle cx={w * 0.834} cy={h * 0.862} r={2.3} fill={palette.pebbleDotFill} />

              {/* White organic pebble #2 near bottom */}
              <ellipse
                cx={w * 0.732}
                cy={h * 0.978}
                rx={14}
                ry={11.5}
                fill={palette.pebbleFill}
                stroke={palette.isOutlineStyle ? palette.detailStroke : 'none'}
                strokeWidth={palette.isOutlineStyle ? 1.3 : 0}
              />
              <circle cx={w * 0.732} cy={h * 0.978} r={2.6} fill={palette.pebbleDotFill} />

              {/* Mint rounded X */}
              <g
                stroke={palette.crossFill}
                strokeWidth={7}
                strokeLinecap="round"
              >
                <line x1={w * 0.8} y1={h * 0.922} x2={w * 0.838} y2={h * 0.952} />
                <line x1={w * 0.838} y1={h * 0.922} x2={w * 0.8} y2={h * 0.952} />
              </g>

              {/* Sky-blue 6-spoke starburst near lower-right edge */}
              <g
                stroke={palette.starburstFill}
                strokeWidth={8}
                strokeLinecap="round"
              >
                <line x1={w * 0.962} y1={h * 0.892} x2={w * 0.962} y2={h * 0.968} />
                <line x1={w * 0.924} y1={h * 0.912} x2={w * 0.992} y2={h * 0.946} />
                <line x1={w * 0.924} y1={h * 0.946} x2={w * 0.992} y2={h * 0.912} />
              </g>
            </g>
          ) : null}
        </g>

        {/* ============================================================ */}
        {/* MID-RIGHT & BOTTOM-LEFT BOTANICAL LEAF SPRIGS                */}
        {/* ============================================================ */}
        {form.showDecorations ? (
          <g
            fill="none"
            stroke={palette.leafStroke}
            strokeWidth={2.1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Mid-right botanical leaf sprig curving in from right edge */}
            <path
              d={`M ${w} ${h * 0.565} Q ${w * 0.955} ${h * 0.52}, ${w * 0.885} ${h * 0.495}`}
            />
            {/* Top-left tip leaf */}
            <path
              d={`M ${w * 0.888} ${h * 0.495} Q ${w * 0.865} ${h * 0.478}, ${w * 0.844} ${h * 0.464} Q ${w * 0.858} ${h * 0.496}, ${w * 0.888} ${h * 0.495} Z`}
            />
            {/* Left-side leaves */}
            <path
              d={`M ${w * 0.925} ${h * 0.512} Q ${w * 0.878} ${h * 0.506}, ${w * 0.842} ${h * 0.524} Q ${w * 0.882} ${h * 0.536}, ${w * 0.925} ${h * 0.512} Z`}
            />
            <path
              d={`M ${w * 0.955} ${h * 0.532} Q ${w * 0.905} ${h * 0.536}, ${w * 0.868} ${h * 0.556} Q ${w * 0.916} ${h * 0.562}, ${w * 0.955} ${h * 0.532} Z`}
            />
            <path
              d={`M ${w * 0.978} ${h * 0.552} Q ${w * 0.935} ${h * 0.562}, ${w * 0.905} ${h * 0.585} Q ${w * 0.952} ${h * 0.584}, ${w * 0.978} ${h * 0.552} Z`}
            />
            {/* Upper-right leaves */}
            <path
              d={`M ${w * 0.946} ${h * 0.526} Q ${w * 0.932} ${h * 0.486}, ${w * 0.962} ${h * 0.466} Q ${w * 0.974} ${h * 0.498}, ${w * 0.946} ${h * 0.526} Z`}
            />
            <path
              d={`M ${w * 0.978} ${h * 0.55} Q ${w * 0.972} ${h * 0.516}, ${w * 0.996} ${h * 0.498} Q ${w} ${h * 0.528}, ${w * 0.978} ${h * 0.55} Z`}
            />
            {/* Lower-right trailing leaf */}
            <path
              d={`M ${w * 0.992} ${h * 0.608} Q ${w * 0.955} ${h * 0.618}, ${w * 0.938} ${h * 0.635} Q ${w * 0.972} ${h * 0.642}, ${w * 0.998} ${h * 0.624}`}
            />

            {/* Bottom-left botanical leaf sprig */}
            <path
              d={`M ${w * 0.008} ${h} Q ${w * 0.025} ${h * 0.968}, ${w * 0.048} ${h * 0.935}`}
            />
            <path
              d={`M ${w * 0.044} ${h * 0.94} Q ${w * 0.046} ${h * 0.916}, ${w * 0.072} ${h * 0.908} Q ${w * 0.07} ${h * 0.934}, ${w * 0.044} ${h * 0.94} Z`}
            />
            <path
              d={`M ${w * 0.024} ${h * 0.972} Q ${w * 0.056} ${h * 0.952}, ${w * 0.095} ${h * 0.945} Q ${w * 0.075} ${h * 0.976}, ${w * 0.024} ${h * 0.972} Z`}
            />
            <path
              d={`M ${w * 0.048} ${h * 0.996} Q ${w * 0.088} ${h * 0.974}, ${w * 0.126} ${h * 0.978} Q ${w * 0.096} ${h * 0.999}, ${w * 0.048} ${h * 0.996} Z`}
            />
            <path
              d={`M ${w * 0.015} ${h * 0.958} Q ${w * 0.004} ${h * 0.932}, ${w * 0.002} ${h * 0.902} Q ${w * 0.022} ${h * 0.928}, ${w * 0.015} ${h * 0.958} Z`}
            />
          </g>
        ) : null}

        {/* ============================================================ */}
        {/* RIGHT-SIDE SPARKLES CLUSTER                                  */}
        {/* ============================================================ */}
        {form.showDecorations ? (
          <g>
            {renderSparkle(w * 0.852, h * 0.236, 23 * sx, 30 * sx, palette.sparkleDarkStroke, 3)}
            {renderSparkle(w * 0.932, h * 0.198, 17 * sx, 22 * sx, palette.sparkleDarkStroke, 2.6)}
            {renderSparkle(w * 0.912, h * 0.264, 13 * sx, 17 * sx, palette.sparkleDarkStroke, 2.4)}
          </g>
        ) : null}

        {/* ============================================================ */}
        {/* CENTERPIECE VECTOR FREESTYLE SWIMMER + WATER RIPPLES         */}
        {/* ============================================================ */}
        <g transform={`translate(0, ${swimmerShiftY}) scale(${sx})`}>
          {/* 1. Swimmer lower torso / hip / shoulder base skin */}
          <path
            d="M 262 490 C 266 462, 276 436, 302 388 L 398 376 C 450 404, 496 442, 534 488 L 262 490 Z"
            fill={palette.skinFill}
            stroke={palette.skinStroke ?? 'none'}
            strokeWidth={palette.skinStroke ? 1.8 : 0}
            strokeLinejoin="round"
          />

          {/* 2. Aqua swimsuit over torso */}
          <path
            d="M 299 385 C 325 398, 360 400, 396 376 L 455 418 C 434 446, 412 468, 397 490 L 300 490 C 312 456, 322 436, 325 422 C 314 410, 305 398, 299 385 Z"
            fill={palette.swimsuitFill}
            stroke={palette.swimsuitStroke ?? 'none'}
            strokeWidth={palette.swimsuitStroke ? 1.8 : 0}
            strokeLinejoin="round"
          />
          {/* Subtle swimsuit bust contour curve */}
          <path
            d="M 364 458 C 373 468, 388 468, 396 461"
            fill="none"
            stroke={palette.detailStroke}
            strokeWidth={2.2}
            strokeLinecap="round"
          />

          {/* 3. Overhead freestyle reaching arm & hand */}
          <path
            d="M 396 376 C 350 338, 296 298, 260 278 C 238 266, 214 270, 192 282 C 154 303, 110 332, 74 358 C 56 371, 48 388, 56 398 C 63 406, 70 402, 74 396 C 74 405, 81 408, 88 403 C 91 408, 99 406, 100 396 C 102 389, 101 384, 105 379 C 142 356, 186 330, 224 314 C 232 311, 238 313, 244 319 C 266 340, 286 365, 302 388 Z"
            fill={palette.skinFill}
            stroke={palette.skinStroke ?? 'none'}
            strokeWidth={palette.skinStroke ? 1.8 : 0}
            strokeLinejoin="round"
          />

          {/* 4. Dark sculpted hair & top bun */}
          <path
            d="M 244 352 C 254 344, 270 350, 276 360 C 288 366, 292 382, 282 396 C 272 414, 264 438, 246 449 C 224 462, 194 456, 178 434 C 164 414, 165 384, 184 366 C 201 350, 226 348, 244 352 Z"
            fill={palette.hairFill}
          />

          {/* 5. Head, neck & ears */}
          <path
            d="M 222 384 C 236 375, 254 378, 266 390 C 278 402, 284 418, 306 432 C 314 437, 302 478, 292 490 L 260 490 C 262 476, 266 460, 264 446 C 250 452, 232 450, 220 442 C 212 448, 200 444, 202 434 C 203 428, 208 426, 212 425 C 204 410, 208 393, 222 384 Z"
            fill={palette.skinFill}
            stroke={palette.skinStroke ?? 'none'}
            strokeWidth={palette.skinStroke ? 1.8 : 0}
            strokeLinejoin="round"
          />
          {/* Upper ear peeking from hair */}
          <path
            d="M 254 382 C 262 372, 274 374, 274 384 C 274 391, 268 395, 262 394 Z"
            fill={palette.skinFill}
            stroke={palette.skinStroke ?? 'none'}
            strokeWidth={palette.skinStroke ? 1.5 : 0}
          />

          {/* 6. Minimalist facial expression (breathing during freestyle stroke) */}
          <g
            fill="none"
            stroke={palette.detailStroke}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Upper ear tick */}
            <path d="M 262 384 L 267 382 L 266 387" />
            {/* Lower ear tick */}
            <path d="M 209 435 L 214 434 L 213 439" />
            {/* Eyebrows */}
            <path d="M 230 392 Q 237 387, 243 391" />
            <path d="M 212 411 Q 213 404, 219 402" />
            {/* Nose line */}
            <path d="M 230 404 L 254 422 L 251 426" />
            {/* Breathing O-mouth */}
            <circle cx={261} cy={429} r={4.2} />
          </g>
          {/* Expressive tiny eye dots */}
          <circle cx={243} cy={401} r={2.2} fill={palette.detailStroke} />
          <circle cx={224} cy={417} r={2.2} fill={palette.detailStroke} />

          {/* 7. Flowing horizontal water ripples */}
          <g
            fill="none"
            stroke={palette.waterStroke}
            strokeWidth={4.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Main primary waterline under torso */}
            <path d="M 214 490 C 242 480, 268 485, 294 492 C 324 499, 354 486, 384 492 C 414 498, 444 486, 474 490 C 500 494, 522 490, 540 486" />
            {/* Secondary foreground ripple left-center */}
            <path d="M 176 503 C 204 503, 228 494, 256 497 C 282 500, 304 510, 332 506 C 358 502, 382 500, 412 506" />
            {/* Right wave trail */}
            <path d="M 338 521 C 366 516, 392 522, 420 520 C 446 518, 470 508, 496 510 C 508 511, 514 512, 520 512" />
            {/* Deep lower ripple */}
            <path d="M 228 532 C 254 532, 274 538, 300 534 C 322 530, 342 538, 364 534" />
          </g>
        </g>

        {/* ============================================================ */}
        {/* TYPOGRAPHY: SOCIAL HANDLE & BOLD 2-LINE DISPLAY HEADLINE     */}
        {/* ============================================================ */}
        {socialHandle ? (
          <text
            x={safeLeft}
            y={socialY}
            fill={palette.headingFill}
            fontFamily={palette.bodyFont}
            fontSize={16.5}
            fontWeight={400}
            letterSpacing={0.2}
            dominantBaseline="alphabetic"
          >
            {socialHandle}
          </text>
        ) : null}

        <text
          x={safeLeft}
          y={headlineStartY}
          fill={palette.headingFill}
          fontFamily={palette.displayFont}
          fontSize={headlineSize}
          fontWeight={900}
          letterSpacing={-1.4}
          dominantBaseline="alphabetic"
        >
          {headlineLine1}
        </text>
        {headlineLine2 ? (
          <text
            x={safeLeft}
            y={headlineStartY + headlineLeading}
            fill={palette.headingFill}
            fontFamily={palette.displayFont}
            fontSize={headlineSize}
            fontWeight={900}
            letterSpacing={-1.4}
            dominantBaseline="alphabetic"
          >
            {headlineLine2}
          </text>
        ) : null}

        {/* ============================================================ */}
        {/* RIGHT-ALIGNED REGISTRATION BLOCK                             */}
        {/* ============================================================ */}
        {registrationHeading ? (
          <text
            x={safeRight}
            y={regStartY}
            fill={palette.headingFill}
            fontFamily={palette.displayFont}
            fontSize={16}
            fontWeight={700}
            letterSpacing={0.7}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {registrationHeading}
          </text>
        ) : null}

        {eventDate ? (
          <text
            x={safeRight}
            y={regStartY + 24}
            fill={palette.bodyFill}
            fontFamily={palette.bodyFont}
            fontSize={16.5}
            fontWeight={400}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {eventDate}
          </text>
        ) : null}

        {addressLine1 ? (
          <text
            x={safeRight}
            y={regStartY + 47}
            fill={palette.bodyFill}
            fontFamily={palette.bodyFont}
            fontSize={16.5}
            fontWeight={400}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {addressLine1}
          </text>
        ) : null}

        {addressLine2 ? (
          <text
            x={safeRight}
            y={regStartY + 70}
            fill={palette.bodyFill}
            fontFamily={palette.bodyFont}
            fontSize={16.5}
            fontWeight={400}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {addressLine2}
          </text>
        ) : null}

        {/* ============================================================ */}
        {/* LOWER-LEFT DESCRIPTION, CTA PILL BUTTON & WEBSITE            */}
        {/* ============================================================ */}
        {descriptionLines.map((line, index) => (
          <text
            key={index}
            x={safeLeft}
            y={descStartY + index * descLineHeight}
            fill={palette.bodyFill}
            fontFamily={palette.bodyFont}
            fontSize={14.5}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        ))}

        {ctaLabel ? (
          <g>
            <rect
              x={safeLeft}
              y={ctaY}
              width={ctaWidth}
              height={38}
              rx={10}
              fill={palette.ctaFill}
              stroke={palette.ctaStroke ?? 'none'}
              strokeWidth={palette.ctaStroke ? 1.8 : 0}
            />
            <text
              x={safeLeft + ctaWidth / 2}
              y={ctaY + 24}
              fill={palette.ctaTextFill}
              fontFamily={palette.displayFont}
              fontSize={14.5}
              fontWeight={700}
              letterSpacing={1.1}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {ctaLabel}
            </text>
          </g>
        ) : null}

        {website ? (
          <text
            x={safeLeft}
            y={websiteY}
            fill={palette.headingFill}
            fontFamily={palette.bodyFont}
            fontSize={16}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {website}
          </text>
        ) : null}

        {/* ============================================================ */}
        {/* OVERLAPPING CIRCULAR PRICE BADGE                             */}
        {/* ============================================================ */}
        {form.showPriceBadge ? (
          <g>
            <circle
              cx={badgeCx}
              cy={badgeCy}
              r={badgeR}
              fill={palette.badgeFill}
              stroke={palette.badgeStroke ?? 'none'}
              strokeWidth={palette.badgeStroke ? 2 : 0}
            />
            {pricePrefix ? (
              <text
                x={badgeCx}
                y={badgeCy - 24}
                fill={palette.badgeTextFill}
                fontFamily={palette.displayFont}
                fontSize={13.5}
                fontWeight={600}
                letterSpacing={0.8}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {pricePrefix}
              </text>
            ) : null}
            <text
              x={badgeCx}
              y={badgeCy + Math.round(priceAmountSize * 0.36)}
              fill={palette.badgeTextFill}
              fontFamily={palette.displayFont}
              fontSize={priceAmountSize}
              fontWeight={900}
              letterSpacing={-0.8}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {priceAmount}
            </text>
            {pricePeriod ? (
              <text
                x={badgeCx}
                y={badgeCy + 36}
                fill={palette.badgeTextFill}
                fontFamily={palette.displayFont}
                fontSize={11}
                fontWeight={600}
                letterSpacing={0.5}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {pricePeriod}
              </text>
            ) : null}
          </g>
        ) : null}

        {/* ============================================================ */}
        {/* CONDITIONAL FREE-THEME WATERMARK (Ink Saver + Free tier ONLY) */}
        {/* ============================================================ */}
        {showFreeWatermark ? (
          <text
            x={w / 2}
            y={h - 14}
            fill="#8C8C8C"
            fontFamily={palette.displayFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
