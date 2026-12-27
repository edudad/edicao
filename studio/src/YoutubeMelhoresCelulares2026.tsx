import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import chaptersData from '../public/yt_melhores_celulares_2026/chapters.json';
import fullWordsData from '../public/yt_melhores_celulares_2026/voice_full.words.json';

const FONT = "'Inter', 'Segoe UI', system-ui, sans-serif";

// Light Tech Palette — Clean, Bright, High-Contrast Tech Aesthetic (ComparaDois DNA)
const L = {
  bgTop: '#F8FAFC',
  bgBottom: '#EFF6FF',
  card: 'rgba(255, 255, 255, 0.92)',
  cardSolid: '#FFFFFF',
  cardSoft: '#F1F5F9',
  ink: '#0F172A',
  inkSub: '#334155',
  muted: '#64748B',
  border: 'rgba(15, 23, 42, 0.10)',
  shadow: '0 18px 48px rgba(15, 23, 42, 0.09)',
  shadowStrong: '0 24px 64px rgba(15, 23, 42, 0.14)',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  cyan: '#0891B2',
  green: '#16A34A',
  greenSoft: '#DCFCE7',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  red: '#DC2626',
  redSoft: '#FEE2E2',
  purple: '#7C3AED',
  purpleSoft: '#F3E8FF',
  white: '#FFFFFF',
};

const SIDEBAR_W = 148;
const STAGE_RIGHT = SIDEBAR_W + 40;

interface WordItem {
  w: string;
  s: number;
  e: number;
}
const WORDS = fullWordsData as WordItem[];

const CHAPTER_META = [
  { short: 'ABERTURA', accent: L.green },
  { short: '3 FILTROS', accent: L.amber },
  { short: 'MOTO G35', accent: L.cyan },
  { short: 'GALAXY A36', accent: L.green },
  { short: 'ALERTA', accent: L.red },
  { short: 'DUELO VS', accent: L.blue },
  { short: 'GALAXY S24', accent: L.purple },
  { short: 'RESUMO', accent: L.green },
];

// Clean conceptual vector SVG icon for each chapter
const ChapterVectorIcon: React.FC<{ idx: number; size: number; color: string }> = ({ idx, size, color }) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 2.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (idx) {
    case 0:
      return (
        <svg {...props}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10 18h4" />
          <path d="M12 6.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill={color} stroke="none" />
        </svg>
      );
    case 1:
      return (
        <svg {...props}>
          <polygon points="3,4 21,4 14,12.5 14,19.5 10,17.5 10,12.5" />
        </svg>
      );
    case 2:
      return (
        <svg {...props}>
          <path d="M5 12.5a9.5 9.5 0 0 1 14 0" />
          <path d="M8.5 16a5 5 0 0 1 7 0" />
          <circle cx="12" cy="19.5" r="1.5" fill={color} stroke="none" />
          <path d="M2.5 9a13.5 13.5 0 0 1 19 0" opacity="0.55" />
        </svg>
      );
    case 3:
      return (
        <svg {...props}>
          <path d="M3 17l2-9 5 4 2-6 2 6 5-4 2 9z" />
          <path d="M4 20h16" />
        </svg>
      );
    case 4:
      return (
        <svg {...props}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M10.3 21a2 2 0 0 0 3.4 0" />
        </svg>
      );
    case 5:
      return (
        <svg {...props}>
          <polygon points="13,2 4,14 11.5,14 10.5,22 20,10 12.5,10" fill={color} fillOpacity="0.18" />
        </svg>
      );
    case 6:
      return (
        <svg {...props}>
          <polygon points="6,4 18,4 22,9.5 12,21 2,9.5" />
          <path d="M2 9.5h20M12 21L8.5 9.5 12 4l3.5 5.5z" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3" />
        </svg>
      );
  }
};

// Beat wrapper with whip-zoom / slide entrance & smooth living camera drift
const Beat: React.FC<{
  frame: number;
  fps: number;
  startSec: number;
  endSec: number;
  enterFrom?: 'zoom' | 'left' | 'right' | 'bottom' | 'drop';
  children: React.ReactNode;
}> = ({ frame, fps, startSec, endSec, enterFrom = 'zoom', children }) => {
  const sf = Math.round(startSec * fps);
  const ef = Math.round(endSec * fps);
  if (frame < sf - 4 || frame > ef + 6) return null;

  const local = Math.max(0, frame - sf);
  const sp = spring({ frame: local, fps, config: { damping: 14, stiffness: 175, mass: 0.7 } });
  const exitOpacity = interpolate(frame, [ef - 6, ef + 2], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enterOpacity = interpolate(frame, [sf - 2, sf + 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const driftScale = 1 + interpolate(local, [0, Math.max(1, ef - sf)], [0, 0.022], {
    extrapolateRight: 'clamp',
  });

  let tx = 0;
  let ty = 0;
  let sc = 1;
  if (enterFrom === 'zoom') sc = interpolate(sp, [0, 1], [0.86, 1]);
  if (enterFrom === 'left') tx = interpolate(sp, [0, 1], [-110, 0]);
  if (enterFrom === 'right') tx = interpolate(sp, [0, 1], [110, 0]);
  if (enterFrom === 'bottom') ty = interpolate(sp, [0, 1], [85, 0]);
  if (enterFrom === 'drop') ty = interpolate(sp, [0, 1], [-85, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 84,
        bottom: 92,
        left: 42,
        right: STAGE_RIGHT,
        opacity: enterOpacity * exitOpacity,
        transform: `translate(${tx}px, ${ty}px) scale(${sc * driftScale})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </div>
  );
};

// Light Tech Background: Ice-white blueprint grid, soft luminous orbs & floating geometric vectors
const LightTechBackground: React.FC<{ frame: number; accent: string }> = ({ frame, accent }) => {
  const d1X = Math.sin(frame / 44) * 75;
  const d1Y = Math.cos(frame / 38) * 50;
  const d2X = Math.cos(frame / 50) * 85;
  const d2Y = Math.sin(frame / 42) * 55;
  const gridShift = (frame * 0.9) % 52;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${L.bgTop} 0%, #F1F5F9 50%, ${L.bgBottom} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Clean tech blueprint grid */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage:
            'linear-gradient(rgba(37,99,235,0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.065) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          transform: `translate(${-gridShift}px, ${-gridShift * 0.45}px)`,
        }}
      />
      {/* Luminous ambient accent orbs */}
      <div
        style={{
          position: 'absolute',
          left: -130 + d1X,
          top: -150 + d1Y,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: accent,
          opacity: 0.12,
          filter: 'blur(95px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 140 + d2X,
          bottom: -180 + d2Y,
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: L.blue,
          opacity: 0.11,
          filter: 'blur(95px)',
        }}
      />
      {/* Subtle geometric tech vectors */}
      {[
        { x: 100, y: 170, s: 18, sp: 1.2, c: L.blue, t: 'plus' },
        { x: 430, y: 860, s: 15, sp: 0.9, c: L.green, t: 'ring' },
        { x: 980, y: 155, s: 16, sp: 1.4, c: L.amber, t: 'plus' },
        { x: 1460, y: 780, s: 20, sp: 1.1, c: L.cyan, t: 'ring' },
        { x: 240, y: 650, s: 10, sp: 1.5, c: L.purple, t: 'dot' },
        { x: 1280, y: 230, s: 11, sp: 1.2, c: L.blue, t: 'dot' },
      ].map((p, idx) => {
        const yOff = Math.sin(frame / (22 / p.sp) + idx * 1.4) * 20;
        const rot = frame * p.sp * 1.1;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: p.x,
              top: p.y + yOff,
              opacity: 0.28,
              transform: `rotate(${rot}deg)`,
            }}
          >
            {p.t === 'plus' && (
              <svg width={p.s} height={p.s} viewBox="0 0 24 24">
                <path d="M12 3v18M3 12h18" stroke={p.c} strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            )}
            {p.t === 'ring' && (
              <svg width={p.s} height={p.s} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8" fill="none" stroke={p.c} strokeWidth="3" />
              </svg>
            )}
            {p.t === 'dot' && (
              <div style={{ width: p.s, height: p.s, borderRadius: '50%', background: p.c }} />
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Conceptual Expandable Iconic Right Rail (Light Tech Glass Edition)
const ConceptualRightRail: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const sec = frame / fps;
  let activeIdx = 0;
  for (let i = 0; i < chaptersData.chapters.length; i++) {
    if (sec >= chaptersData.chapters[i].startSec) activeIdx = i;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 24,
        bottom: 24,
        right: 22,
        width: SIDEBAR_W,
        borderRadius: 32,
        background: 'rgba(255, 255, 255, 0.84)',
        border: '1.5px solid rgba(15, 23, 42, 0.09)',
        boxShadow: '0 20px 56px rgba(15, 23, 42, 0.11)',
        padding: '22px 10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 40,
      }}
    >
      {/* Subtle vertical timeline spine */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          bottom: 52,
          left: '50%',
          width: 2.5,
          transform: 'translateX(-50%)',
          background: 'rgba(15, 23, 42, 0.10)',
          borderRadius: 99,
          zIndex: 0,
        }}
      />

      {CHAPTER_META.map((meta, idx) => {
        const ch = chaptersData.chapters[idx];
        const isDone = idx < activeIdx;
        const isActive = idx === activeIdx;

        const chLocalFrames = Math.max(0, frame - Math.round(ch.startSec * fps));
        const expandSp = isActive
          ? spring({ frame: chLocalFrames, fps, config: { damping: 14, stiffness: 145 } })
          : 0;

        const chElapsed = Math.max(0, sec - ch.startSec);
        const remainingRatio = isActive
          ? Math.max(0, Math.min(1, 1 - chElapsed / Math.max(0.1, ch.durationSec)))
          : 0;

        const ringSize = 84;
        const ringR = 35;
        const circ = 2 * Math.PI * ringR;
        const dashOffset = circ * (1 - remainingRatio);

        if (isActive) {
          const cardH = interpolate(expandSp, [0, 1], [62, 160]);
          const iconPulse = 1 + Math.sin(frame / 10) * 0.06;
          return (
            <div
              key={idx}
              style={{
                position: 'relative',
                zIndex: 2,
                width: 124,
                height: cardH,
                borderRadius: 28,
                background: L.cardSolid,
                border: `2.5px solid ${meta.accent}`,
                boxShadow: `0 12px 32px ${meta.accent}33`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 9,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: ringSize,
                  height: ringSize,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width={ringSize}
                  height={ringSize}
                  viewBox={`0 0 ${ringSize} ${ringSize}`}
                  style={{ transform: 'rotate(-90deg)' }}
                >
                  <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={ringR}
                    fill={`${meta.accent}10`}
                    stroke="rgba(15, 23, 42, 0.09)"
                    strokeWidth="6.5"
                  />
                  <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={ringR}
                    fill="none"
                    stroke={meta.accent}
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <div
                  style={{
                    position: 'absolute',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${iconPulse})`,
                  }}
                >
                  <ChapterVectorIcon idx={idx} size={32} color={meta.accent} />
                </div>
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 900,
                  letterSpacing: 1.0,
                  color: L.ink,
                  textTransform: 'uppercase',
                  opacity: interpolate(expandSp, [0.35, 1], [0, 1], { extrapolateLeft: 'clamp' }),
                }}
              >
                {meta.short}
              </div>
            </div>
          );
        }

        return (
          <div
            key={idx}
            style={{
              position: 'relative',
              zIndex: 2,
              width: 52,
              height: 52,
              borderRadius: '50%',
              background: isDone ? L.blueSoft : L.cardSolid,
              border: `1.5px solid ${isDone ? L.blue : 'rgba(15, 23, 42, 0.12)'}`,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChapterVectorIcon idx={idx} size={22} color={isDone ? L.blue : '#94A3B8'} />
            {isDone && (
              <div
                style={{
                  position: 'absolute',
                  top: -3,
                  right: -3,
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: L.blue,
                  border: '2px solid #FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  fontWeight: 900,
                  color: L.white,
                }}
              >
                ✓
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// Synced Kinetic Subtitles Pill (Light Tech Contrast Pill)
const KineticSpeechBar: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const sec = frame / fps;
  let activeIdx = WORDS.findIndex((w) => sec >= w.s && sec <= w.e + 0.16);
  if (activeIdx === -1) {
    activeIdx = WORDS.findIndex((w) => w.s > sec) - 1;
  }
  if (activeIdx < 0) return null;

  const groupSize = 6;
  const groupStart = Math.floor(activeIdx / groupSize) * groupSize;
  const slice = WORDS.slice(groupStart, groupStart + groupSize);
  if (slice.length === 0) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 22,
        left: 42,
        right: STAGE_RIGHT,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 35,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 26px',
          borderRadius: 999,
          background: 'rgba(15, 23, 42, 0.90)',
          border: '1.5px solid rgba(37, 99, 235, 0.35)',
          boxShadow: '0 12px 32px rgba(15, 23, 42, 0.22)',
        }}
      >
        {slice.map((item, idx) => {
          const isCurrent = sec >= item.s && sec <= item.e + 0.18;
          const isPast = sec > item.e + 0.18;
          return (
            <span
              key={`${groupStart}-${idx}`}
              style={{
                fontSize: isCurrent ? 27 : 24,
                fontWeight: isCurrent ? 900 : 700,
                color: isCurrent ? '#4ADE80' : isPast ? L.white : '#94A3B8',
                transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
              }}
            >
              {item.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Top Brand Pill + Live Audio Bars (Light Tech Glass)
const TopBar: React.FC<{ frame: number; tag: string; accent: string }> = ({ frame, tag, accent }) => (
  <div
    style={{
      position: 'absolute',
      top: 22,
      left: 42,
      right: STAGE_RIGHT,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 35,
    }}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '8px 18px',
        borderRadius: 999,
        background: L.card,
        border: `1.5px solid ${L.border}`,
        boxShadow: '0 6px 20px rgba(15,23,42,0.07)',
      }}
    >
      <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 26, height: 26, borderRadius: 6 }} />
      <span style={{ fontSize: 18, fontWeight: 900, color: L.ink }}>comparadois.com.br</span>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 18, marginLeft: 4 }}>
        {[0, 1, 2, 3].map((b) => {
          const h = 5 + Math.abs(Math.sin(frame / 4 + b * 1.3)) * 13;
          return <div key={b} style={{ width: 3.5, height: h, borderRadius: 2, background: L.blue }} />;
        })}
      </div>
    </div>

    <div
      style={{
        padding: '8px 18px',
        borderRadius: 999,
        background: L.card,
        border: `1.5px solid ${accent}44`,
        boxShadow: '0 6px 20px rgba(15,23,42,0.06)',
        fontSize: 15.5,
        fontWeight: 900,
        color: accent,
        letterSpacing: 0.4,
      }}
    >
      {tag}
    </div>
  </div>
);

// Custom Rich Vector Illustrations (Light Tech Styled)
const WalletDrainVector: React.FC<{ frame: number }> = ({ frame }) => {
  const shake = Math.sin(frame * 0.65) * 4;
  const bill1Y = -((frame * 2.4) % 90);
  const bill2Y = -(((frame + 28) * 2.1) % 95);
  return (
    <svg width="260" height="240" viewBox="0 0 260 240" style={{ transform: `rotate(${shake * 0.4}deg)` }}>
      <g transform={`translate(90, ${85 + bill1Y}) rotate(-14)`} opacity={1 + bill1Y / 100}>
        <rect x="0" y="0" width="76" height="40" rx="8" fill="#16A34A" stroke="#BBF7D0" strokeWidth="2.5" />
        <text x="38" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily={FONT}>R$</text>
      </g>
      <g transform={`translate(135, ${95 + bill2Y}) rotate(18)`} opacity={1 + bill2Y / 105}>
        <rect x="0" y="0" width="72" height="38" rx="8" fill="#DC2626" stroke="#FECACA" strokeWidth="2.5" />
        <text x="36" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900" fontFamily={FONT}>-R$</text>
      </g>
      <rect x="34" y="106" width="192" height="114" rx="24" fill="#0F172A" stroke="#2563EB" strokeWidth="4" />
      <rect x="48" y="90" width="164" height="32" rx="12" fill="#2563EB" />
      <rect x="164" y="144" width="68" height="42" rx="12" fill="#1E293B" stroke="#60A5FA" strokeWidth="3.5" />
      <circle cx="186" cy="165" r="8" fill="#F59E0B" />
      <g transform={`translate(182, 54) scale(${1 + Math.sin(frame / 4) * 0.08})`}>
        <polygon points="28,0 56,48 0,48" fill="#DC2626" stroke="#FEF08A" strokeWidth="3" strokeLinejoin="round" />
        <text x="28" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily={FONT}>!</text>
      </g>
    </svg>
  );
};

const ShieldBellVector: React.FC<{ frame: number }> = ({ frame }) => {
  const ringRot = Math.sin(frame * 0.55) * 14;
  return (
    <svg width="230" height="230" viewBox="0 0 230 230">
      <circle cx="115" cy="115" r={92 + Math.sin(frame / 6) * 6} fill="rgba(22,163,74,0.10)" stroke="#16A34A" strokeWidth="2.5" strokeDasharray="8 8" />
      <path d="M115 28 L186 58 V116 C186 164 155 194 115 208 C75 194 44 164 44 116 V58 Z" fill="#DCFCE7" stroke="#16A34A" strokeWidth="5" />
      <g transform={`translate(115, 112) rotate(${ringRot}) translate(-115, -112)`}>
        <path d="M115 68 C94 68 82 82 82 104 V130 L70 144 H160 L148 130 V104 C148 82 136 68 115 68 Z" fill="#D97706" stroke="#FEF3C7" strokeWidth="3" />
        <circle cx="115" cy="154" r="10" fill="#B45309" />
      </g>
    </svg>
  );
};

const GoldenFilterVector: React.FC<{ frame: number }> = ({ frame }) => {
  const dropY = (frame * 3) % 52;
  return (
    <svg width="240" height="220" viewBox="0 0 240 220">
      <g transform={`translate(36, ${10 + dropY * 0.5})`} opacity={0.9}>
        <rect x="0" y="0" width="76" height="26" rx="13" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="38" y="18" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="900" fontFamily={FONT}>✗ TRAVA</text>
      </g>
      <g transform={`translate(128, ${18 + dropY * 0.4})`} opacity={0.9}>
        <rect x="0" y="0" width="84" height="26" rx="13" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="42" y="18" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="900" fontFamily={FONT}>✗ CARO</text>
      </g>
      <polygon points="34,68 206,68 144,136 144,186 96,172 96,136" fill="url(#goldFunnelL)" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
      <defs>
        <linearGradient id="goldFunnelL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <g transform={`translate(120, ${188 + (dropY % 24) * 0.5})`}>
        <circle cx="0" cy="0" r="14" fill="#16A34A" stroke="#FFFFFF" strokeWidth="3" />
        <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily={FONT}>✓</text>
      </g>
    </svg>
  );
};

// Reusable Product Hero Showcase Card
const PhoneHeroBeat: React.FC<{
  frame: number;
  badge: string;
  title: string;
  price: string;
  sub: string;
  img: string;
  accent: string;
  chips: string[];
}> = ({ frame, badge, title, price, sub, img, accent, chips }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 56, width: '100%', justifyContent: 'center' }}>
    <div
      style={{
        width: 410,
        height: 490,
        borderRadius: 32,
        background: L.cardSolid,
        border: `3px solid ${accent}`,
        boxShadow: `0 24px 60px ${accent}25`,
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -20,
          padding: '8px 22px',
          borderRadius: 999,
          background: accent,
          color: L.white,
          fontSize: 19,
          fontWeight: 900,
          letterSpacing: 1,
        }}
      >
        {badge}
      </div>
      <div style={{ width: 290, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${Math.sin(frame / 10) * 9}px)` }}>
        <Img src={staticFile(`yt_melhores_celulares_2026/${img}`)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
      <div style={{ fontSize: price.length > 12 ? 32 : 42, fontWeight: 900, color: accent, whiteSpace: 'nowrap' }}>{price}</div>
    </div>

    <div style={{ maxWidth: 740, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ fontSize: 24, fontWeight: 900, color: accent, letterSpacing: 1.4 }}>{sub}</div>
      <div style={{ fontSize: 68, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2, color: L.ink }}>{title}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 8 }}>
        {chips.map((c) => (
          <div
            key={c}
            style={{
              padding: '13px 22px',
              borderRadius: 16,
              background: L.cardSolid,
              border: `2px solid ${accent}44`,
              boxShadow: '0 8px 22px rgba(15,23,42,0.06)',
              fontSize: 22,
              fontWeight: 800,
              color: L.ink,
            }}
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const YoutubeMelhoresCelulares2026: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Dynamic ambient accent & top tag per chapter
  let accent = L.blue;
  let tag = 'GUIA 2026 · COMPARADOIS';
  if (sec < 50.8) { accent = sec >= 41.2 && sec < 47.0 ? L.red : L.green; tag = 'CAP. 01 · ABERTURA & OS 6 MODELOS'; }
  else if (sec < 102.6) { accent = L.amber; tag = 'CAP. 02 · OS 3 FILTROS DE OURO'; }
  else if (sec < 159.4) { accent = L.cyan; tag = 'CAP. 03 · #5 MOTO G35 5G (ENTRADA)'; }
  else if (sec < 215.1) { accent = L.green; tag = 'CAP. 04 · #2 GALAXY A36 5G (NOTA 9,5)'; }
  else if (sec < 286.5) { accent = L.red; tag = 'CAP. 05 · ALERTA DE PREÇO (G84 & NOTE 13)'; }
  else if (sec < 364.3) { accent = L.blue; tag = 'CAP. 06 · #1 GALAXY A56 + DUELO AO VIVO'; }
  else if (sec < 417.4) { accent = L.purple; tag = 'CAP. 07 · #6 GALAXY S24 (COMPACTO)'; }
  else { accent = L.green; tag = 'CAP. 08 · MAPA FINAL POR BOLSO'; }

  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: L.ink }}>
      <Audio src={staticFile('yt_melhores_celulares_2026/voice_full.mp3')} />
      <LightTechBackground frame={frame} accent={accent} />
      <TopBar frame={frame} tag={tag} accent={accent} />

      {/* ========================================================================
          CHAPTER 1 (0.0s – 50.8s): 10 RAPID-FIRE BEATS
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={0} endSec={4.5} enterFrom="zoom">
        <div style={{ position: 'absolute', fontSize: 320, fontWeight: 900, color: 'transparent', WebkitTextStroke: '3px rgba(37,99,235,0.10)', transform: `translateX(${interpolate(frame, [0, 135], [-40, 40])}px)` }}>
          2026
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 48, zIndex: 2 }}>
          <WalletDrainVector frame={frame} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 960 }}>
            <div style={{ alignSelf: 'flex-start', padding: '8px 20px', borderRadius: 999, background: L.amberSoft, border: `2px solid ${L.amber}`, color: '#92400E', fontSize: 21, fontWeight: 900 }}>
              ⚠️ CUIDADO AO COMPRAR EM 2026
            </div>
            <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.0, letterSpacing: -2, color: L.ink }}>
              CELULAR BARATO
            </div>
            <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1.0, letterSpacing: -2, color: L.red, transform: `scale(${spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 10, stiffness: 220 } })})`, transformOrigin: 'left center' }}>
              PODE SAIR CARO! 💸
            </div>
          </div>
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={4.5} endSec={10.5} enterFrom="right">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: L.amber, letterSpacing: 2 }}>SABE POR QUÊ?</div>
          <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -1.5, color: L.ink }}>
            DEZENAS COM <span style={{ color: L.blue }}>QUASE O MESMO NOME</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 26, width: '100%', justifyContent: 'center' }}>
          {[
            { brand: 'SAMSUNG', color: L.blue, soft: L.blueSoft, models: ['Galaxy A35', 'Galaxy A36 5G', 'Galaxy A55', 'Galaxy A56 5G', 'Galaxy S24'], delay: 16 },
            { brand: 'MOTOROLA', color: L.purple, soft: L.purpleSoft, models: ['Moto G34', 'Moto G35 5G', 'Moto G54', 'Moto G84', 'Moto G85'], delay: 34 },
            { brand: 'XIAOMI', color: L.amber, soft: L.amberSoft, models: ['Redmi Note 13', 'Note 13 5G', 'Note 13 Pro', 'Note 14', 'Note 14 Pro'], delay: 52 },
          ].map((col, idx) => {
            const lf = Math.max(0, frame - Math.round(4.5 * fps) - col.delay);
            const sp = spring({ frame: lf, fps, config: { damping: 13, stiffness: 170 } });
            return (
              <div
                key={col.brand}
                style={{
                  flex: 1,
                  maxWidth: 440,
                  borderRadius: 26,
                  background: L.cardSolid,
                  border: `2.5px solid ${col.color}`,
                  boxShadow: L.shadow,
                  padding: '24px 22px',
                  transform: `translateY(${(1 - sp) * 65 + Math.sin(frame / 14 + idx) * 6}px)`,
                  opacity: sp,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span style={{ fontSize: 28, fontWeight: 900, color: col.color }}>{col.brand}</span>
                  <span style={{ fontSize: 24 }}>📱❓</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {col.models.map((m) => (
                    <div key={m} style={{ padding: '8px 14px', borderRadius: 12, background: col.soft, color: L.ink, fontSize: 20, fontWeight: 800 }}>
                      {m}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={10.5} endSec={15.2} enterFrom="bottom">
        {(() => {
          const lf = Math.max(0, frame - Math.round(10.5 * fps));
          const barFair = interpolate(lf, [8, 36], [0, 170], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const barInflated = interpolate(lf, [18, 56], [0, 375], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const livePrice = Math.round(interpolate(lf, [18, 60], [1499, 3586], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 60, width: '100%', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 44, height: 450, padding: '28px 44px', borderRadius: 28, background: L.cardSolid, border: `1.5px solid ${L.border}`, boxShadow: L.shadow }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: L.green }}>R$ 1.500</div>
                  <div style={{ width: 120, height: barFair, borderRadius: '18px 18px 8px 8px', background: 'linear-gradient(180deg, #22C55E, #16A34A)' }} />
                  <div style={{ fontSize: 17, fontWeight: 800, color: L.muted }}>VALOR JUSTO</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  <div style={{ fontSize: 34, fontWeight: 900, color: L.red }}>R$ {livePrice.toLocaleString('pt-BR')}</div>
                  <div style={{ width: 120, height: barInflated, borderRadius: '18px 18px 8px 8px', background: 'linear-gradient(180deg, #EF4444, #B91C1C)' }} />
                  <div style={{ fontSize: 17, fontWeight: 800, color: L.red }}>HOJE NA LOJA</div>
                </div>
              </div>
              <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ alignSelf: 'flex-start', padding: '10px 24px', borderRadius: 14, background: L.red, color: L.white, fontSize: 34, fontWeight: 900, transform: 'rotate(-3deg)' }}>
                  🚨 QUASE O DOBRO!
                </div>
                <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.04, letterSpacing: -1.5, color: L.ink }}>
                  APARELHO FAMOSO <span style={{ color: L.red }}>CUSTANDO 2× MAIS</span>
                </div>
                <div style={{ fontSize: 25, fontWeight: 600, color: L.inkSub }}>
                  Preços dinâmicos disparam sem avisar quem compra no impulso.
                </div>
              </div>
            </div>
          );
        })()}
      </Beat>

      <Beat frame={frame} fps={fps} startSec={15.2} endSec={20.5} enterFrom="zoom">
        {(() => {
          const lf = Math.max(0, frame - Math.round(15.2 * fps));
          const rot = frame * 1.4;
          const nodes = [
            { label: 'BENCHMARK & CPU', icon: '⚡', x: -400, y: -150, c: L.blue, d: 10 },
            { label: 'TELA & CÂMERA', icon: '📸', x: 400, y: -150, c: L.purple, d: 22 },
            { label: 'BATERIA 5.000 mAh', icon: '🔋', x: -400, y: 150, c: L.green, d: 34 },
            { label: 'MENOR PREÇO REAL', icon: '🏷️', x: 400, y: 150, c: L.amber, d: 46 },
          ];
          return (
            <div style={{ position: 'relative', width: 1240, height: 540, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="1240" height="540" viewBox="0 0 1240 540" style={{ position: 'absolute', inset: 0 }}>
                {nodes.map((n, i) => (
                  <line key={i} x1="620" y1="270" x2={620 + n.x} y2={270 + n.y} stroke={n.c} strokeWidth="3.5" strokeDasharray="10 8" strokeDashoffset={-frame * 2.5} opacity={0.55} />
                ))}
                <circle cx="620" cy="270" r="145" fill="none" stroke="rgba(37,99,235,0.35)" strokeWidth="2.5" strokeDasharray="18 12" transform={`rotate(${rot} 620 270)`} />
                <circle cx="620" cy="270" r="185" fill="none" stroke="rgba(22,163,74,0.28)" strokeWidth="2" strokeDasharray="8 14" transform={`rotate(${-rot * 0.7} 620 270)`} />
              </svg>
              <div style={{ zIndex: 4, width: 224, height: 224, borderRadius: '50%', background: L.cardSolid, border: `4px solid ${L.blue}`, boxShadow: '0 16px 50px rgba(37,99,235,0.24)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 78, height: 78, borderRadius: 16 }} />
                <div style={{ fontSize: 18, fontWeight: 900, color: L.ink }}>CRUZAMENTO</div>
                <div style={{ fontSize: 14, fontWeight: 900, color: L.green }}>100% DADOS REAIS</div>
              </div>
              {nodes.map((n) => {
                const sp = spring({ frame: Math.max(0, lf - n.d), fps, config: { damping: 12, stiffness: 190 } });
                return (
                  <div key={n.label} style={{ position: 'absolute', left: 620 + n.x - 165, top: 270 + n.y - 44, width: 330, height: 88, borderRadius: 20, background: L.cardSolid, border: `2.5px solid ${n.c}`, boxShadow: L.shadow, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', transform: `scale(${sp})` }}>
                    <span style={{ fontSize: 34 }}>{n.icon}</span>
                    <span style={{ fontSize: 21, fontWeight: 900, color: L.ink }}>{n.label}</span>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </Beat>

      <Beat frame={frame} fps={fps} startSec={20.5} endSec={25.0} enterFrom="zoom">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: L.blue, letterSpacing: 2 }}>SELEÇÃO OFICIAL · COMPARADOIS 2026</div>
          <div style={{ fontSize: 66, fontWeight: 900, letterSpacing: -2, color: L.ink }}>
            OS <span style={{ color: L.green }}>6 MELHORES</span> CUSTO-BENEFÍCIO
          </div>
        </div>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'center' }}>
          {[
            { name: 'Moto G35', tag: 'R$ 1.202', img: 'moto_g35.webp', c: L.cyan },
            { name: 'Galaxy A36', tag: 'R$ 1.398', img: 'galaxy_a36.webp', c: L.green },
            { name: 'Moto G84', tag: '8/256 GB', img: 'moto_g84.webp', c: L.amber },
            { name: 'Note 13', tag: '108 MP', img: 'redmi_note_13.webp', c: L.amber },
            { name: 'Galaxy A56', tag: '#1 GERAL', img: 'galaxy_a56.webp', c: L.blue },
            { name: 'Galaxy S24', tag: '6,2" TOPO', img: 'galaxy_s24.webp', c: L.purple },
          ].map((p, i) => {
            const lf = Math.max(0, frame - Math.round(20.5 * fps) - i * 8);
            const sp = spring({ frame: lf, fps, config: { damping: 11, stiffness: 190 } });
            return (
              <div key={p.name} style={{ width: 228, borderRadius: 24, background: L.cardSolid, border: `2.5px solid ${p.c}`, boxShadow: L.shadow, padding: '16px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, transform: `translateY(${(1 - sp) * 100 + Math.sin(frame / 10 + i * 0.9) * 8}px) rotate(${(i - 2.5) * 2.2}deg) scale(${sp})` }}>
                <div style={{ width: 175, height: 195, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 6 }}>
                  <Img src={staticFile(`yt_melhores_celulares_2026/${p.img}`)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 22, fontWeight: 900, color: L.ink }}>{p.name}</div>
                <div style={{ padding: '4px 14px', borderRadius: 999, background: p.c, color: L.white, fontSize: 16, fontWeight: 900 }}>{p.tag}</div>
              </div>
            );
          })}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={25.0} endSec={29.5} enterFrom="left">
        {(() => {
          const lf = Math.max(0, frame - Math.round(25.0 * fps));
          const arrowPct = interpolate(lf, [10, 65], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: '100%', justifyContent: 'center' }}>
              <div style={{ width: 440, borderRadius: 28, background: L.cardSolid, border: `2.5px solid ${L.green}`, boxShadow: L.shadow, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
                <div style={{ padding: '6px 16px', borderRadius: 999, background: L.greenSoft, color: L.green, fontSize: 18, fontWeight: 900 }}>📶 MAIS BARATO COM 5G</div>
                <Img src={staticFile('yt_melhores_celulares_2026/moto_g35.webp')} style={{ width: 210, height: 210, objectFit: 'contain' }} />
                <div style={{ fontSize: 34, fontWeight: 900 }}>Moto G35 5G</div>
                <div style={{ fontSize: 42, fontWeight: 900, color: L.green }}>R$ 1.202</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: 280 }}>
                <div style={{ fontSize: 21, fontWeight: 900, color: L.blue, letterSpacing: 1.5 }}>TODOS OS BOLSOS</div>
                <div style={{ width: '100%', height: 14, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden' }}>
                  <div style={{ width: `${arrowPct}%`, height: '100%', background: `linear-gradient(90deg, ${L.green}, ${L.blue}, ${L.purple})` }} />
                </div>
                <div style={{ fontSize: 36 }}>💸 ➔ ⚡ ➔ 👑</div>
              </div>
              <div style={{ width: 440, borderRadius: 28, background: L.cardSolid, border: `2.5px solid ${L.purple}`, boxShadow: L.shadow, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
                <div style={{ padding: '6px 16px', borderRadius: 999, background: L.purpleSoft, color: L.purple, fontSize: 18, fontWeight: 900 }}>👑 TOPO DE LINHA COMPACTO</div>
                <Img src={staticFile('yt_melhores_celulares_2026/galaxy_s24.webp')} style={{ width: 210, height: 210, objectFit: 'contain' }} />
                <div style={{ fontSize: 34, fontWeight: 900 }}>Galaxy S24</div>
                <div style={{ fontSize: 38, fontWeight: 900, color: L.purple }}>6,2" · Exynos 2400</div>
              </div>
            </div>
          );
        })()}
      </Beat>

      <Beat frame={frame} fps={fps} startSec={29.5} endSec={36.2} enterFrom="zoom">
        <PhoneHeroBeat
          frame={frame}
          badge="SEGREDO #1 🔥"
          title="MUITO MAIS BARATO E ENTREGA QUASE TUDO!"
          price="R$ 1.398"
          sub="GALAXY A36 5G · FICA LIGADO NISSO 👇"
          img="galaxy_a36.webp"
          accent={L.green}
          chips={['✓ Super AMOLED 120 Hz', '✓ Brilho 1.900 nits', '✓ 5.000 mAh · 45 W', '✓ Proteção IP67']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={36.2} endSec={41.2} enterFrom="right">
        <div style={{ width: 1220, borderRadius: 28, background: L.cardSolid, overflow: 'hidden', boxShadow: L.shadowStrong, border: `3px solid ${L.blue}` }}>
          <div style={{ background: '#F1F5F9', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${L.border}` }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#22C55E' }} />
            </div>
            <div style={{ background: L.white, padding: '6px 26px', borderRadius: 999, fontSize: 18, fontWeight: 800, color: L.inkSub, border: `1px solid ${L.border}` }}>
              🔒 comparadois.com.br/celular/galaxy-a36-vs-galaxy-a56
            </div>
            <div style={{ padding: '5px 14px', borderRadius: 999, background: L.red, color: L.white, fontSize: 15, fontWeight: 900 }}>
              ● AO VIVO NO MEIO DO VÍDEO
            </div>
          </div>
          <div style={{ padding: '36px 46px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Img src={staticFile('yt_melhores_celulares_2026/galaxy_a36.webp')} style={{ width: 150, height: 180, objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Galaxy A36 5G</div>
                <div style={{ fontSize: 34, fontWeight: 900, color: L.green }}>R$ 1.398 (-26%)</div>
                <div style={{ marginTop: 8, padding: '6px 14px', borderRadius: 10, background: L.greenSoft, color: L.green, fontSize: 20, fontWeight: 900 }}>Nota 9,5 / 10</div>
              </div>
            </div>
            <div style={{ width: 112, height: 112, borderRadius: '50%', background: L.ink, color: L.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, fontWeight: 900, transform: `scale(${1 + Math.sin(frame / 5) * 0.08})` }}>
              VS
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, textAlign: 'right' }}>
              <div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Galaxy A56 5G</div>
                <div style={{ fontSize: 34, fontWeight: 900, color: L.blue }}>R$ 1.900</div>
                <div style={{ marginTop: 8, padding: '6px 14px', borderRadius: 10, background: L.blueSoft, color: L.blue, fontSize: 20, fontWeight: 900 }}>+49% AnTuTu ⚡</div>
              </div>
              <Img src={staticFile('yt_melhores_celulares_2026/galaxy_a56.webp')} style={{ width: 150, height: 180, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={41.2} endSec={47.0} enterFrom="drop">
        <div style={{ padding: '10px 28px', borderRadius: 999, background: L.red, color: L.white, fontSize: 24, fontWeight: 900, marginBottom: 16 }}>
          🚨 SEGREDO #2 · PREÇO INFLACIONADO HOJE!
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 28, textAlign: 'center', color: L.ink }}>
          NÃO CAIA NESSA <span style={{ color: L.red }}>ARMADILHA DAS LOJAS</span>
        </div>
        <div style={{ display: 'flex', gap: 36, width: '100%', justifyContent: 'center' }}>
          {[
            { name: 'Moto G84', img: 'moto_g84.webp', bad: 'R$ 1.999', fair: 'Justo: R$ 1.300 – 1.500' },
            { name: 'Redmi Note 13', img: 'redmi_note_13.webp', bad: 'R$ 3.586', fair: 'Justo: abaixo de R$ 1.500' },
          ].map((item, idx) => (
            <div key={item.name} style={{ width: 570, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.red}`, boxShadow: L.shadow, padding: 26, display: 'flex', alignItems: 'center', gap: 24, transform: `translateY(${Math.sin(frame / 8 + idx * 2) * 6}px)` }}>
              <Img src={staticFile(`yt_melhores_celulares_2026/${item.img}`)} style={{ width: 145, height: 175, objectFit: 'contain', flexShrink: 0 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: L.ink }}>{item.name}</div>
                <div style={{ fontSize: 52, fontWeight: 900, color: L.red, lineHeight: 1 }}>{item.bad} 📈</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: L.green }}>✓ {item.fair}</div>
              </div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={47.0} endSec={50.8} enterFrom="zoom">
        {sec < 49.3 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
            <ShieldBellVector frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 780 }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: L.green, letterSpacing: 1.5 }}>SEU ESCUDO NO COMPARADOIS</div>
              <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.04, color: L.ink }}>
                ALERTA DE PREÇO <span style={{ color: L.amber }}>100% GRÁTIS</span>
              </div>
              <div style={{ fontSize: 27, fontWeight: 600, color: L.inkSub }}>
                O site te avisa quando o preço despencar pra faixa justa!
              </div>
            </div>
          </div>
        ) : (
          <div style={{ fontSize: 96, fontWeight: 900, letterSpacing: -2.5, color: L.blue }}>
            BORA DIRETO AO PONTO! ⚡
          </div>
        )}
      </Beat>

      {/* ========================================================================
          CHAPTER 2 (50.8s – 102.6s): 3 FILTROS DE OURO
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={50.8} endSec={56.5} enterFrom="bottom">
        <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
          <GoldenFilterVector frame={frame} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 820 }}>
            <div style={{ alignSelf: 'flex-start', padding: '8px 22px', borderRadius: 999, background: L.amberSoft, border: `2px solid ${L.amber}`, color: '#92400E', fontSize: 21, fontWeight: 900 }}>
              CAPÍTULO 02 · REGRA DE OURO
            </div>
            <div style={{ fontSize: 68, fontWeight: 900, lineHeight: 1.04, letterSpacing: -2, color: L.ink }}>
              NÃO JOGUE <span style={{ color: L.amber }}>DINHEIRO FORA!</span>
            </div>
            <div style={{ fontSize: 27, fontWeight: 600, color: L.inkSub }}>
              Aplique estes 3 filtros antes de olhar qualquer celular em 2026.
            </div>
          </div>
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={56.5} endSec={62.6} enterFrom="zoom">
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28, textAlign: 'center', color: L.ink }}>
          OS <span style={{ color: L.blue }}>3 FILTROS</span> QUE EVITAM TRAVAR EM 2 ANOS
        </div>
        <div style={{ display: 'flex', gap: 28, width: '100%', justifyContent: 'center' }}>
          {[
            { num: '01', title: 'MEMÓRIA RAM', sub: '6 GB ou 8 GB', icon: '🧠', color: L.green },
            { num: '02', title: 'ARMAZENAMENTO', sub: '128 GB ou 256 GB', icon: '💾', color: L.blue },
            { num: '03', title: 'BATERIA + 5G', sub: '5.000 mAh + NFC', icon: '🔋', color: L.amber },
          ].map((f, idx) => (
            <div key={f.num} style={{ flex: 1, maxWidth: 420, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${f.color}`, boxShadow: L.shadow, padding: '32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `translateY(${Math.sin(frame / 10 + idx) * 6}px)` }}>
              <div style={{ fontSize: 64 }}>{f.icon}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: f.color, letterSpacing: 2 }}>FILTRO {f.num}</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: L.ink }}>{f.title}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: L.inkSub }}>{f.sub}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={62.6} endSec={74.1} enterFrom="left">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 2, marginBottom: 8 }}>FILTRO 01 · VELOCIDADE SEM ENGASGOS</div>
        <div style={{ fontSize: 60, fontWeight: 900, marginBottom: 30, color: L.ink }}>MEMÓRIA RAM: QUANTO VOCÊ PRECISA?</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: 1120 }}>
          {[
            { label: '4 GB RAM', pct: 42, desc: 'Uso leve: WhatsApp, banco e YouTube (orçamento apertado)', color: L.amber, badge: 'ENTRADA' },
            { label: '6 GB RAM', pct: 74, desc: 'Dia a dia fluido e ótimo equilíbrio de preço', color: L.blue, badge: 'IDEAL ✓' },
            { label: '8 GB RAM', pct: 100, desc: 'Folga total para durar vários anos sem travar', color: L.green, badge: 'SOSSEGO TOTAL ★' },
          ].map((r, i) => {
            const lf = Math.max(0, frame - Math.round(62.6 * fps) - i * 16);
            const w = interpolate(lf, [0, 32], [0, r.pct], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={r.label} style={{ padding: '22px 28px', borderRadius: 22, background: L.cardSolid, border: `2px solid ${r.color}44`, boxShadow: L.shadow }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontSize: 30, fontWeight: 900, color: L.ink }}>{r.label}</span>
                  <span style={{ padding: '5px 14px', borderRadius: 999, background: `${r.color}18`, color: r.color, fontSize: 17, fontWeight: 900 }}>{r.badge}</span>
                </div>
                <div style={{ width: '100%', height: 16, borderRadius: 99, background: '#E2E8F0', overflow: 'hidden', marginBottom: 10 }}>
                  <div style={{ width: `${w}%`, height: '100%', background: r.color, borderRadius: 99 }} />
                </div>
                <div style={{ fontSize: 21, fontWeight: 600, color: L.inkSub }}>{r.desc}</div>
              </div>
            );
          })}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={74.1} endSec={87.5} enterFrom="right">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.blue, letterSpacing: 2, marginBottom: 8 }}>FILTRO 02 · ESPAÇO INTERNO</div>
        <div style={{ fontSize: 60, fontWeight: 900, marginBottom: 32, color: L.ink }}>ARMAZENAMENTO SEM DOR DE CABEÇA</div>
        <div style={{ display: 'flex', gap: 36, width: 1180, justifyContent: 'center' }}>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `2.5px solid ${L.blue}`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 72 }}>💾</div>
            <div style={{ fontSize: 52, fontWeight: 900, color: L.blue }}>128 GB</div>
            <div style={{ padding: '6px 18px', borderRadius: 999, background: L.blueSoft, color: L.blue, fontSize: 18, fontWeight: 900 }}>MÍNIMO CONFORTÁVEL</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: L.inkSub, textAlign: 'center' }}>
              Espaço suficiente para apps, fotos e atualizações sem sufoco.
            </div>
          </div>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `2.5px solid ${L.green}`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 72 }}>☁️🚫</div>
            <div style={{ fontSize: 52, fontWeight: 900, color: L.green }}>256 GB</div>
            <div style={{ padding: '6px 18px', borderRadius: 999, background: L.greenSoft, color: L.green, fontSize: 18, fontWeight: 900 }}>SEM PAGAR NUVEM TODO MÊS</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: L.inkSub, textAlign: 'center' }}>
              Ideal pra quem grava muitos vídeos, tira muitas fotos e quer folga.
            </div>
          </div>
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={87.5} endSec={102.6} enterFrom="zoom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.amber, letterSpacing: 2, marginBottom: 8 }}>FILTRO 03 · AUTONOMIA + FUTURO</div>
        <div style={{ fontSize: 58, fontWeight: 900, marginBottom: 32, color: L.ink }}>BATERIA 5.000 mAh + 5G + NFC</div>
        <div style={{ display: 'flex', gap: 28, width: 1220 }}>
          {[
            { icon: '🔋', title: '5.000 mAh', sub: 'Aguenta o dia inteiro fora da tomada', c: L.green },
            { icon: '📶', title: 'CONEXÃO 5G', sub: 'Já existe até abaixo de R$ 1.200', c: L.blue },
            { icon: '💳', title: 'NFC POR APROXIMAÇÃO', sub: 'Valoriza muito na hora de revender', c: L.amber },
          ].map((x, idx) => (
            <div key={x.title} style={{ flex: 1, padding: 30, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${x.c}`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `translateY(${Math.sin(frame / 9 + idx * 1.4) * 7}px)` }}>
              <div style={{ fontSize: 68 }}>{x.icon}</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: x.c, textAlign: 'center' }}>{x.title}</div>
              <div style={{ fontSize: 21, fontWeight: 600, color: L.inkSub, textAlign: 'center' }}>{x.sub}</div>
            </div>
          ))}
        </div>
      </Beat>

      {/* ========================================================================
          CHAPTER 3 (102.6s – 159.4s): #5 MOTO G35 5G
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={102.6} endSec={122.0} enterFrom="right">
        <PhoneHeroBeat
          frame={frame}
          badge="#5 · FAIXA DE ENTRADA"
          title="Motorola Moto G35 5G"
          price="R$ 1.000 – R$ 1.202"
          sub="OPÇÃO MAIS RACIONAL PRA GASTAR POUCO COM 5G"
          img="moto_g35.webp"
          accent={L.cyan}
          chips={['📶 5G de entrada', '💰 Menor preço real', '✓ 128 GB de espaço']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={122.0} endSec={137.0} enterFrom="bottom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.cyan, letterSpacing: 2, marginBottom: 8 }}>O QUE O MOTO G35 ENTREGA</div>
        <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 28, color: L.ink }}>PACOTE HONESTO POR R$ 1.202</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, width: 1160 }}>
          {[
            { icon: '📱', title: 'Tela 6,72"', sub: 'Grande e confortável para vídeos e leitura' },
            { icon: '📸', title: 'Câmera 50 MP', sub: 'Principal nítida para registros do dia a dia' },
            { icon: '💾', title: '128 GB Internos', sub: 'Boa folga para um aparelho de entrada' },
            { icon: '🔋', title: '5.000 mAh', sub: 'Bateria para o dia inteiro numa boa' },
          ].map((s, idx) => (
            <div key={s.title} style={{ padding: '24px 28px', borderRadius: 24, background: L.cardSolid, border: `2px solid ${L.cyan}44`, boxShadow: L.shadow, display: 'flex', alignItems: 'center', gap: 20, transform: `translateY(${Math.sin(frame / 11 + idx) * 5}px)` }}>
              <span style={{ fontSize: 52 }}>{s.icon}</span>
              <div>
                <div style={{ fontSize: 30, fontWeight: 900, color: L.ink }}>{s.title}</div>
                <div style={{ fontSize: 20, fontWeight: 600, color: L.inkSub }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={137.0} endSec={159.4} enterFrom="zoom">
        <div style={{ padding: '8px 22px', borderRadius: 999, background: L.amberSoft, border: `2px solid ${L.amber}`, color: '#92400E', fontSize: 22, fontWeight: 900, marginBottom: 14 }}>
          ⚠️ PONTO DE ATENÇÃO · 4 GB DE RAM
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28, color: L.ink, textAlign: 'center' }}>
          PARA QUEM O MOTO G35 SERVE?
        </div>
        <div style={{ display: 'flex', gap: 34, width: 1180 }}>
          <div style={{ flex: 1, padding: 32, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.green}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: L.green, marginBottom: 14 }}>✓ VAI SUPER BEM EM:</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: L.ink, lineHeight: 1.7 }}>
              • WhatsApp e redes sociais<br />• Apps de banco e navegador<br />• YouTube e streaming no dia a dia
            </div>
          </div>
          <div style={{ flex: 1, padding: 32, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.blue}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: L.blue, marginBottom: 14 }}>⬆️ QUER MAIS FÔLEGO?</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: L.ink, lineHeight: 1.7 }}>
              • Para jogos e 10 apps abertos juntos<br />• Suba 1 degrau pro próximo modelo<br />• O <span style={{ color: L.green }}>campeão de custo-benefício!</span>
            </div>
          </div>
        </div>
      </Beat>

      {/* ========================================================================
          CHAPTER 4 (159.4s – 215.1s): #2 GALAXY A36 5G
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={159.4} endSec={173.5} enterFrom="right">
        <PhoneHeroBeat
          frame={frame}
          badge="#2 · CAMPEÃO CUSTO-BENEFÍCIO"
          title="Samsung Galaxy A36 5G"
          price="R$ 1.398"
          sub="FAIXA MAIS DISPUTADA DO BRASIL · NOTA 9,5/10"
          img="galaxy_a36.webp"
          accent={L.green}
          chips={['🏆 Nota 9,5 no ComparaDois', '📉 -26% vs A56', '💧 Proteção IP67']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={173.5} endSec={196.0} enterFrom="bottom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 2, marginBottom: 8 }}>PACOTE COMPLETO DA SAMSUNG</div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 26, color: L.ink }}>FICHA TÉCNICA QUE IMPRESSIONA</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22, width: 1240 }}>
          {[
            { icon: '☀️', t: 'Super AMOLED 6,7"', s: '120 Hz · 1.900 nits (excelente no sol)' },
            { icon: '⚡', t: 'Snapdragon 6 Gen 3', s: '6 GB RAM · 128 GB internos' },
            { icon: '🎥', t: 'Câmera 50 MP 4K', s: 'Gravação em 4K nítida' },
            { icon: '🔋', t: '5.000 mAh · 45 W', s: 'Recarga rápida de topo' },
            { icon: '💧', t: 'Proteção IP67', s: 'Resistente à água e poeira' },
            { icon: '🏷️', t: 'R$ 1.398 hoje', s: 'Imbatível nessa faixa de preço' },
          ].map((c, idx) => (
            <div key={c.t} style={{ padding: 24, borderRadius: 22, background: L.cardSolid, border: `2px solid ${L.green}44`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', gap: 8, transform: `translateY(${Math.sin(frame / 10 + idx) * 5}px)` }}>
              <span style={{ fontSize: 40 }}>{c.icon}</span>
              <div style={{ fontSize: 25, fontWeight: 900, color: L.ink }}>{c.t}</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: L.inkSub }}>{c.s}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={196.0} endSec={215.1} enterFrom="zoom">
        <div style={{ display: 'flex', gap: 36, width: 1220, alignItems: 'center' }}>
          <div style={{ flex: 1, padding: 32, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.amber}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: L.amber, marginBottom: 12 }}>⚠️ PONTOS DE ATENÇÃO</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: L.ink, lineHeight: 1.7 }}>
              • Fotos noturnas um degrau abaixo da linha S<br />• 6 GB RAM para multitarefa muito pesada
            </div>
          </div>
          <div style={{ flex: 1.15, padding: 34, borderRadius: 26, background: 'linear-gradient(145deg, #EFF6FF, #FFFFFF)', border: `3px solid ${L.blue}`, boxShadow: L.shadowStrong }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: L.blue, letterSpacing: 1.5, marginBottom: 10 }}>A GRANDE DÚVIDA 🤔</div>
            <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.12, color: L.ink, marginBottom: 14 }}>
              Vale pagar <span style={{ color: L.blue }}>+R$ 500</span> pra pular pro A56?
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: L.green }}>
              → Em 2 minutos vou abrir o comparador ao vivo!
            </div>
          </div>
        </div>
      </Beat>

      {/* ========================================================================
          CHAPTER 5 (215.1s – 286.5s): #3 MOTO G84 & #4 REDMI NOTE 13 — ALERTA
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={215.1} endSec={229.0} enterFrom="zoom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.amber, letterSpacing: 2, marginBottom: 8 }}>OS QUERIDINHOS 8 GB / 256 GB</div>
        <div style={{ fontSize: 58, fontWeight: 900, marginBottom: 28, color: L.ink }}>MOTO G84 & REDMI NOTE 13</div>
        <div style={{ display: 'flex', gap: 40, justifyContent: 'center' }}>
          {[
            { name: 'Motorola Moto G84', img: 'moto_g84.webp', tag: '8 GB · 256 GB · Leve' },
            { name: 'Xiaomi Redmi Note 13', img: 'redmi_note_13.webp', tag: '8 GB · 256 GB · 108 MP' },
          ].map((p, idx) => (
            <div key={p.name} style={{ width: 480, padding: 30, borderRadius: 28, background: L.cardSolid, border: `2.5px solid ${L.amber}`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `translateY(${Math.sin(frame / 10 + idx * 2) * 7}px)` }}>
              <Img src={staticFile(`yt_melhores_celulares_2026/${p.img}`)} style={{ width: 220, height: 220, objectFit: 'contain' }} />
              <div style={{ fontSize: 32, fontWeight: 900, color: L.ink }}>{p.name}</div>
              <div style={{ padding: '6px 18px', borderRadius: 999, background: L.amberSoft, color: '#92400E', fontSize: 20, fontWeight: 900 }}>{p.tag}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={229.0} endSec={240.8} enterFrom="left">
        <PhoneHeroBeat
          frame={frame}
          badge="#3 · ANDROID LIMPO"
          title="Motorola Moto G84"
          price="8 GB / 256 GB"
          sub="SUPER LEVE NA MÃO E SEM EXCESSO DE APPS"
          img="moto_g84.webp"
          accent={L.purple}
          chips={['🪶 Leve e ergonômico', '📱 Tela 6,55"', '✨ Android limpo', '💾 256 GB de fábrica']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={240.8} endSec={253.0} enterFrom="right">
        <PhoneHeroBeat
          frame={frame}
          badge="#4 · CÂMERA 108 MP"
          title="Xiaomi Redmi Note 13"
          price="108 MP · 256 GB"
          sub="TELA VIBRANTE E FOTOS BEM NÍTIDAS DE DIA"
          img="redmi_note_13.webp"
          accent={L.amber}
          chips={['🌈 Tela vibrante 6,67"', '📸 Principal 108 MP', '💾 8 GB / 256 GB']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={253.0} endSec={272.0} enterFrom="drop">
        <div style={{ padding: '10px 28px', borderRadius: 999, background: L.red, color: L.white, fontSize: 25, fontWeight: 900, marginBottom: 14 }}>
          🚨 ARMADILHA REAL MONITORADA HOJE!
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28, color: L.ink }}>
          PREÇO DINÂMICO <span style={{ color: L.red }}>DISPAROU NAS LOJAS</span>
        </div>
        <div style={{ display: 'flex', gap: 36, width: 1200 }}>
          {[
            { name: 'Moto G84', img: 'moto_g84.webp', bad: 'R$ 1.999', note: 'Mais caro que o Galaxy A56!', fair: 'Faixa justa: R$ 1.300 – R$ 1.500' },
            { name: 'Redmi Note 13', img: 'redmi_note_13.webp', bad: 'R$ 3.586', note: 'Mais que o dobro do justo!', fair: 'Faixa justa: abaixo de R$ 1.500' },
          ].map((x) => (
            <div key={x.name} style={{ flex: 1, padding: 28, borderRadius: 26, background: L.cardSolid, border: `3px solid ${L.red}`, boxShadow: L.shadowStrong, display: 'flex', alignItems: 'center', gap: 22 }}>
              <Img src={staticFile(`yt_melhores_celulares_2026/${x.img}`)} style={{ width: 135, height: 175, objectFit: 'contain' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 30, fontWeight: 900 }}>{x.name}</div>
                <div style={{ fontSize: 48, fontWeight: 900, color: L.red, lineHeight: 1 }}>{x.bad}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: L.red }}>{x.note}</div>
                <div style={{ marginTop: 4, fontSize: 20, fontWeight: 900, color: L.green }}>✓ {x.fair}</div>
              </div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={272.0} endSec={286.5} enterFrom="zoom">
        <div style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
          <ShieldBellVector frame={frame} />
          <div style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 1.5 }}>NUNCA COMPRE NO IMPULSO!</div>
            <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.06, color: L.ink }}>
              FAVORITE ❤️ E CRIE UM <span style={{ color: L.blue }}>ALERTA DE PREÇO</span>
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 6 }}>
              <div style={{ padding: '14px 22px', borderRadius: 16, background: L.cardSolid, border: `2px solid ${L.blue}`, fontSize: 22, fontWeight: 900, color: L.blue }}>
                1. Acesse comparadois.com.br
              </div>
              <div style={{ padding: '14px 22px', borderRadius: 16, background: L.greenSoft, border: `2px solid ${L.green}`, fontSize: 22, fontWeight: 900, color: L.green }}>
                2. Defina R$ 1.300 – R$ 1.500 🔔
              </div>
            </div>
          </div>
        </div>
      </Beat>

      {/* ========================================================================
          CHAPTER 6 (286.5s – 364.3s): #1 GALAXY A56 + DUELO AO VIVO VS A36
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={286.5} endSec={312.5} enterFrom="zoom">
        <PhoneHeroBeat
          frame={frame}
          badge="#1 · MELHOR ESCOLHA GERAL"
          title="Samsung Galaxy A56 5G"
          price="R$ 1.900"
          sub="O INTERMEDIÁRIO MAIS COMPLETO DE 2026"
          img="galaxy_a56.webp"
          accent={L.blue}
          chips={['☀️ Super AMOLED 6,7" 120 Hz', '🔋 5.000 mAh · 45 W', '💧 Proteção IP67', '🔄 Anos de Updates']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={312.5} endSec={327.0} enterFrom="right">
        <div style={{ width: 1240, borderRadius: 28, background: L.cardSolid, overflow: 'hidden', boxShadow: L.shadowStrong, border: `3px solid ${L.blue}` }}>
          <div style={{ background: '#F1F5F9', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${L.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 24, height: 24, borderRadius: 6 }} />
              <span style={{ fontSize: 18, fontWeight: 900 }}>Comparadois · Duelo Ao Vivo</span>
            </div>
            <div style={{ background: L.white, padding: '5px 22px', borderRadius: 999, fontSize: 16, fontWeight: 800, color: L.inkSub, border: `1px solid ${L.border}` }}>
              🔒 comparadois.com.br/celular/samsung-galaxy-a36-5g-vs-samsung-galaxy-a56-5g
            </div>
          </div>
          <div style={{ padding: '24px 36px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 28px', borderRadius: 20, background: L.blue, color: L.white, marginBottom: 18 }}>
              <div style={{ fontSize: 28, fontWeight: 900 }}>Galaxy A36 5G · R$ 1.398</div>
              <div style={{ fontSize: 30, fontWeight: 900 }}>EMPATES NA BASE 🤝</div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>Galaxy A56 5G · R$ 1.900</div>
            </div>
            {[
              ['Tela Super AMOLED 120 Hz', '6,7" · 1.900 nits', '6,7" · 1.900 nits'],
              ['Bateria e Recarga', '5.000 mAh · 45 W', '5.000 mAh · 45 W'],
              ['Câmera Principal', '50 MP · Vídeo 4K', '50 MP · Vídeo 4K'],
              ['Proteção Água/Poeira', 'IP67', 'IP67'],
            ].map(([label, a, b]) => (
              <div key={label} style={{ display: 'grid', gridTemplateColumns: '1fr 280px 1fr', gap: 16, alignItems: 'center', marginBottom: 12 }}>
                <div style={{ padding: '12px 18px', borderRadius: 14, background: L.blueSoft, textAlign: 'center', fontSize: 21, fontWeight: 800, color: L.blue }}>{a}</div>
                <div style={{ textAlign: 'center', fontSize: 18, fontWeight: 800, color: L.inkSub }}>{label}</div>
                <div style={{ padding: '12px 18px', borderRadius: 14, background: L.blueSoft, textAlign: 'center', fontSize: 21, fontWeight: 800, color: L.blue }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={327.0} endSec={340.5} enterFrom="bottom">
        {(() => {
          const lf = Math.max(0, frame - Math.round(327.0 * fps));
          const wA36 = interpolate(lf, [10, 50], [0, 67], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const wA56 = interpolate(lf, [10, 55], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div style={{ width: 1180, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: L.blue, letterSpacing: 2 }}>ONDE O A56 VENCE DE 4 × 1?</div>
                <div style={{ fontSize: 60, fontWeight: 900, color: L.ink }}>
                  NO FÔLEGO: <span style={{ color: L.blue }}>+49% NO ANTUTU</span> + 8 GB RAM ⚡
                </div>
              </div>
              <div style={{ padding: 32, borderRadius: 28, background: L.cardSolid, border: `2px solid ${L.border}`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontSize: 28, fontWeight: 900, color: L.blue }}>Galaxy A56 (Exynos 1580 · 8 GB RAM)</span>
                    <span style={{ fontSize: 30, fontWeight: 900, color: L.blue }}>1.258.600 pts ✓</span>
                  </div>
                  <div style={{ width: '100%', height: 28, borderRadius: 99, background: '#E2E8F0', overflow: 'hidden' }}>
                    <div style={{ width: `${wA56}%`, height: '100%', background: `linear-gradient(90deg, ${L.blue}, #3B82F6)`, borderRadius: 99 }} />
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontSize: 26, fontWeight: 800, color: L.inkSub }}>Galaxy A36 (Snapdragon 6 Gen 3 · 6 GB RAM)</span>
                    <span style={{ fontSize: 28, fontWeight: 800, color: L.inkSub }}>844.447 pts</span>
                  </div>
                  <div style={{ width: '100%', height: 28, borderRadius: 99, background: '#E2E8F0', overflow: 'hidden' }}>
                    <div style={{ width: `${wA36}%`, height: '100%', background: '#94A3B8', borderRadius: 99 }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </Beat>

      <Beat frame={frame} fps={fps} startSec={340.5} endSec={364.3} enterFrom="zoom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 2, marginBottom: 8 }}>VEREDITO DIRETO: A36 VS A56</div>
        <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 30, color: L.ink }}>QUAL DOS DOIS FAZ SENTIDO PRA VOCÊ?</div>
        <div style={{ display: 'flex', gap: 36, width: 1200 }}>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `3px solid ${L.green}`, boxShadow: L.shadowStrong, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ alignSelf: 'flex-start', padding: '6px 16px', borderRadius: 999, background: L.greenSoft, color: L.green, fontSize: 19, fontWeight: 900 }}>NOTA 9,5 · -26% MAIS BARATO</div>
            <div style={{ fontSize: 38, fontWeight: 900, color: L.ink }}>Vai de Galaxy A36 5G</div>
            <div style={{ fontSize: 24, fontWeight: 600, color: L.inkSub, lineHeight: 1.5 }}>
              Quer economizar <b>R$ 500</b> mantendo a mesma tela 120 Hz, bateria de 5.000 mAh e proteção IP67.
            </div>
          </div>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `3px solid ${L.blue}`, boxShadow: L.shadowStrong, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ alignSelf: 'flex-start', padding: '6px 16px', borderRadius: 999, background: L.blueSoft, color: L.blue, fontSize: 19, fontWeight: 900 }}>PLACAR 4 × 1 · +49% POTÊNCIA</div>
            <div style={{ fontSize: 38, fontWeight: 900, color: L.ink }}>Vai de Galaxy A56 5G</div>
            <div style={{ fontSize: 24, fontWeight: 600, color: L.inkSub, lineHeight: 1.5 }}>
              Quer mais fôlego com <b>Exynos 1580</b> e <b>8 GB de RAM</b> para durar mais anos sem engasgar.
            </div>
          </div>
        </div>
      </Beat>

      {/* ========================================================================
          CHAPTER 7 (364.3s – 417.4s): #6 GALAXY S24 COMPACTO
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={364.3} endSec={387.5} enterFrom="right">
        <PhoneHeroBeat
          frame={frame}
          badge="#6 · TOPO COMPACTO"
          title="Samsung Galaxy S24"
          price='Tela 6,2"'
          sub="CABE FÁCIL NO BOLSO E USA COM UMA MÃO SÓ"
          img="galaxy_s24.webp"
          accent={L.purple}
          chips={['📏 Compacto 6,2" vs 6,7"', '💎 Acabamento Premium', '⚡ Exynos 2400']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={387.5} endSec={417.4} enterFrom="bottom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.purple, letterSpacing: 2, marginBottom: 8 }}>HARDWARE DE TOPO + PONTO DE ATENÇÃO</div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28, color: L.ink }}>GALAXY S24: PRÓS & CONTRAS SINCEROS</div>
        <div style={{ display: 'flex', gap: 34, width: 1200 }}>
          <div style={{ flex: 1, padding: 32, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.green}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: L.green, marginBottom: 14 }}>✓ DESTAQUES PREMIUM</div>
            <div style={{ fontSize: 23, fontWeight: 700, color: L.ink, lineHeight: 1.75 }}>
              • Chip Exynos 2400 topo de linha<br />• 8 GB RAM + 256 GB armazenamento<br />• Câmeras muito acima dos intermediários
            </div>
          </div>
          <div style={{ flex: 1, padding: 32, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.amber}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: L.amber, marginBottom: 14 }}>⚠️ FIQUE DE OLHO</div>
            <div style={{ fontSize: 23, fontWeight: 700, color: L.ink, lineHeight: 1.75 }}>
              • Bateria de 4.000 mAh (menor que 5.000)<br />• Preço base ~R$ 4.799<br />• <span style={{ color: L.blue }}>Monitore quedas fortes no ComparaDois!</span>
            </div>
          </div>
        </div>
      </Beat>

      {/* ========================================================================
          CHAPTER 8 (417.4s – 476.8s): MAPA POR BOLSO + CTA FINAL
         ======================================================================== */}
      <Beat frame={frame} fps={fps} startSec={417.4} endSec={460.0} enterFrom="zoom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 2, marginBottom: 6 }}>SALVA ESSE RESUMO RÁPIDO 📌</div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 24, color: L.ink }}>QUAL ESCOLHER PARA CADA BOLSO?</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: 1220 }}>
          {[
            { faixa: 'ATÉ R$ 1.200 (5G)', model: 'Motorola Moto G35 5G', note: 'Entrada racional com 5G e 128 GB', c: L.cyan, active: sec < 428.5 },
            { faixa: 'CASA DOS R$ 1.400', model: 'Samsung Galaxy A36 5G', note: 'Campeão custo-benefício (Nota 9,5/10)', c: L.green, active: sec >= 428.5 && sec < 435.5 },
            { faixa: 'ATÉ R$ 1.900 (+8 GB)', model: 'Samsung Galaxy A56 5G', note: 'Melhor escolha geral (+49% desempenho)', c: L.blue, active: sec >= 435.5 && sec < 442.8 },
            { faixa: '256 GB C/ ALERTA', model: 'Moto G84 ou Redmi Note 13', note: 'Crie alerta e só compre na faixa justa', c: L.amber, active: sec >= 442.8 && sec < 453.5 },
            { faixa: 'COMPACTO PREMIUM', model: 'Samsung Galaxy S24', note: '6,2" + câmeras topo (monitore promoções)', c: L.purple, active: sec >= 453.5 },
          ].map((row) => (
            <div
              key={row.faixa}
              style={{
                display: 'grid',
                gridTemplateColumns: '270px 360px 1fr',
                alignItems: 'center',
                gap: 20,
                padding: '18px 26px',
                borderRadius: 20,
                background: row.active ? L.cardSolid : 'rgba(255,255,255,0.72)',
                border: `2.5px solid ${row.active ? row.c : L.border}`,
                boxShadow: row.active ? `0 12px 32px ${row.c}28` : 'none',
                transform: row.active ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 900, color: row.c }}>{row.faixa}</div>
              <div style={{ fontSize: 25, fontWeight: 900, color: L.ink }}>{row.model}</div>
              <div style={{ fontSize: 20, fontWeight: 600, color: L.inkSub }}>{row.note}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={460.0} endSec={477.5} enterFrom="zoom">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, textAlign: 'center', maxWidth: 1080 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '16px 34px', borderRadius: 26, background: L.cardSolid, border: `3px solid ${L.blue}`, boxShadow: L.shadowStrong }}>
            <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 64, height: 64, borderRadius: 14 }} />
            <span style={{ fontSize: 48, fontWeight: 900, color: L.blue }}>comparadois.com.br</span>
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.08, color: L.ink }}>
            COMPARE SEUS 2 FINALISTAS <span style={{ color: L.green }}>LADO A LADO!</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: L.inkSub }}>
            🔗 Link do artigo completo na descrição · 💬 Comenta qual dos 6 faz mais sentido pro seu bolso!
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 8 }}>
            <div style={{ padding: '12px 26px', borderRadius: 999, background: L.blueSoft, color: L.blue, fontSize: 22, fontWeight: 900 }}>👍 DEIXA O LIKE</div>
            <div style={{ padding: '12px 26px', borderRadius: 999, background: L.redSoft, color: L.red, fontSize: 22, fontWeight: 900 }}>🔔 INSCREVA-SE NO CANAL</div>
          </div>
        </div>
      </Beat>

      <KineticSpeechBar frame={frame} fps={fps} />
      <ConceptualRightRail frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};
