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
import firstMinuteWords from '../public/yt_melhores_celulares_2026/first_minute_words.json';

const FONT = "'Inter', 'Segoe UI', system-ui, sans-serif";
const C = {
  bg: '#080C17',
  bgDeep: '#050811',
  card: '#111827',
  card2: '#151E31',
  border: 'rgba(148,163,184,0.18)',
  blue: '#2563EB',
  blueLight: '#60A5FA',
  cyan: '#06B6D4',
  green: '#22C55E',
  greenBright: '#4ADE80',
  amber: '#F59E0B',
  red: '#EF4444',
  redBright: '#F87171',
  purple: '#A855F7',
  white: '#FFFFFF',
  muted: '#94A3B8',
};

const SIDEBAR_W = 152;
const STAGE_RIGHT = SIDEBAR_W + 42;

interface WordItem {
  w: string;
  s: number;
  e: number;
}
const WORDS = firstMinuteWords as WordItem[];

const CHAPTER_META = [
  { short: 'ABERTURA', accent: '#4ADE80' },
  { short: '3 FILTROS', accent: '#F59E0B' },
  { short: 'MOTO G35', accent: '#38BDF8' },
  { short: 'GALAXY A36', accent: '#4ADE80' },
  { short: 'ALERTA', accent: '#F87171' },
  { short: 'DUELO VS', accent: '#60A5FA' },
  { short: 'GALAXY S24', accent: '#C084FC' },
  { short: 'RESUMO', accent: '#34D399' },
];

// Clean conceptual vector SVG icon for each chapter
const ChapterVectorIcon: React.FC<{ idx: number; size: number; color: string }> = ({ idx, size, color }) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2.1, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (idx) {
    case 0: // Abertura (Spark / Smartphone Launch)
      return (
        <svg {...props}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10 18h4" />
          <path d="M12 6.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill={color} stroke="none" />
        </svg>
      );
    case 1: // 3 Filtros (Golden Funnel)
      return (
        <svg {...props}>
          <polygon points="3,4 21,4 14,12.5 14,19.5 10,17.5 10,12.5" />
        </svg>
      );
    case 2: // Moto G35 5G (Signal Waves)
      return (
        <svg {...props}>
          <path d="M5 12.5a9.5 9.5 0 0 1 14 0" />
          <path d="M8.5 16a5 5 0 0 1 7 0" />
          <circle cx="12" cy="19.5" r="1.4" fill={color} stroke="none" />
          <path d="M2.5 9a13.5 13.5 0 0 1 19 0" opacity="0.6" />
        </svg>
      );
    case 3: // Galaxy A36 (Crown / Best Value)
      return (
        <svg {...props}>
          <path d="M3 17l2-9 5 4 2-6 2 6 5-4 2 9z" />
          <path d="M4 20h16" />
        </svg>
      );
    case 4: // Alerta de Preço (Bell Alert)
      return (
        <svg {...props}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M10.3 21a2 2 0 0 0 3.4 0" />
        </svg>
      );
    case 5: // Duelo A56 vs A36 (Lightning Bolt)
      return (
        <svg {...props}>
          <polygon points="13,2 4,14 11.5,14 10.5,22 20,10 12.5,10" fill={color} fillOpacity="0.22" />
        </svg>
      );
    case 6: // Galaxy S24 (Diamond Compact Flagship)
      return (
        <svg {...props}>
          <polygon points="6,4 18,4 22,9.5 12,21 2,9.5" />
          <path d="M2 9.5h20M12 21L8.5 9.5 12 4l3.5 5.5z" />
        </svg>
      );
    default: // Resumo (Trophy)
      return (
        <svg {...props}>
          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3" />
        </svg>
      );
  }
};

// Beat wrapper with whip-zoom / slide entrance & smooth exit
const BeatStage: React.FC<{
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
  const sp = spring({ frame: local, fps, config: { damping: 13, stiffness: 170, mass: 0.7 } });
  const exitOpacity = interpolate(frame, [ef - 6, ef + 2], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enterOpacity = interpolate(frame, [sf - 2, sf + 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle living camera drift during the beat
  const driftScale = 1 + interpolate(local, [0, Math.max(1, ef - sf)], [0, 0.025], {
    extrapolateRight: 'clamp',
  });

  let tx = 0;
  let ty = 0;
  let sc = 1;
  if (enterFrom === 'zoom') sc = interpolate(sp, [0, 1], [0.84, 1]);
  if (enterFrom === 'left') tx = interpolate(sp, [0, 1], [-120, 0]);
  if (enterFrom === 'right') tx = interpolate(sp, [0, 1], [120, 0]);
  if (enterFrom === 'bottom') ty = interpolate(sp, [0, 1], [90, 0]);
  if (enterFrom === 'drop') ty = interpolate(sp, [0, 1], [-90, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 86,
        bottom: 92,
        left: 44,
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

// Dynamic V04 Kinetic Background with grid, pulsing orbs, speed lines & geometric vectors
const HyperBackground: React.FC<{ frame: number; accent: string }> = ({ frame, accent }) => {
  const drift1X = Math.sin(frame / 42) * 80;
  const drift1Y = Math.cos(frame / 36) * 55;
  const drift2X = Math.cos(frame / 48) * 90;
  const drift2Y = Math.sin(frame / 40) * 60;
  const gridOffset = (frame * 1.1) % 56;

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 35% 30%, #0F172A 0%, ${C.bg} 58%, ${C.bgDeep} 100%)`, overflow: 'hidden' }}>
      {/* Animated moving tech grid */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage:
            'linear-gradient(rgba(59,130,246,0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.065) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          transform: `translate(${-gridOffset}px, ${-gridOffset * 0.5}px)`,
        }}
      />
      {/* Dynamic accent orb */}
      <div
        style={{
          position: 'absolute',
          left: -120 + drift1X,
          top: -140 + drift1Y,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: accent,
          opacity: 0.14,
          filter: 'blur(90px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 220 + drift2X,
          bottom: -180 + drift2Y,
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: C.blue,
          opacity: 0.13,
          filter: 'blur(90px)',
        }}
      />
      {/* Floating geometric vector shapes (+, circles, triangles) */}
      {[
        { x: 110, y: 180, s: 18, sp: 1.3, c: C.blueLight, t: 'plus' },
        { x: 420, y: 860, s: 14, sp: 0.9, c: C.greenBright, t: 'ring' },
        { x: 960, y: 160, s: 16, sp: 1.5, c: C.amber, t: 'plus' },
        { x: 1380, y: 790, s: 20, sp: 1.1, c: C.cyan, t: 'ring' },
        { x: 240, y: 660, s: 12, sp: 1.7, c: C.redBright, t: 'dot' },
        { x: 1210, y: 240, s: 12, sp: 1.2, c: C.greenBright, t: 'dot' },
      ].map((p, idx) => {
        const yOff = Math.sin(frame / (22 / p.sp) + idx * 1.4) * 24;
        const rot = frame * p.sp * 1.2;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: p.x,
              top: p.y + yOff,
              opacity: 0.35,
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

// Conceptual Expandable Iconic Right Rail
const RightVerticalHud: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const sec = frame / fps;
  let activeIdx = 0;
  for (let i = 0; i < chaptersData.chapters.length; i++) {
    if (sec >= chaptersData.chapters[i].startSec) activeIdx = i;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 26,
        bottom: 26,
        right: 22,
        width: SIDEBAR_W,
        borderRadius: 32,
        background: 'rgba(10,15,29,0.78)',
        border: '1.5px solid rgba(148,163,184,0.16)',
        boxShadow: '0 24px 64px rgba(0,0,0,0.55)',
        padding: '22px 12px',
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
          background: 'rgba(148,163,184,0.14)',
          borderRadius: 99,
          zIndex: 0,
        }}
      />

      {CHAPTER_META.map((meta, idx) => {
        const ch = chaptersData.chapters[idx];
        const isDone = idx < activeIdx;
        const isActive = idx === activeIdx;

        // Smooth accordion expansion when this chapter becomes active
        const chLocalFrames = Math.max(0, frame - Math.round(ch.startSec * fps));
        const expandSp = isActive
          ? spring({ frame: chLocalFrames, fps, config: { damping: 14, stiffness: 140 } })
          : 0;

        // Remaining time ratio (1.0 -> 0.0) so circular ring visually depletes as time runs out
        const chElapsed = Math.max(0, sec - ch.startSec);
        const remainingRatio = isActive
          ? Math.max(0, Math.min(1, 1 - chElapsed / Math.max(0.1, ch.durationSec)))
          : 0;

        const ringSize = 86;
        const ringR = 36;
        const circ = 2 * Math.PI * ringR;
        const dashOffset = circ * (1 - remainingRatio);

        if (isActive) {
          const cardH = interpolate(expandSp, [0, 1], [62, 162]);
          const iconPulse = 1 + Math.sin(frame / 10) * 0.06;
          return (
            <div
              key={idx}
              style={{
                position: 'relative',
                zIndex: 2,
                width: 126,
                height: cardH,
                borderRadius: 28,
                background: `linear-gradient(165deg, rgba(15,23,42,0.96), rgba(8,12,23,0.98))`,
                border: `2px solid ${meta.accent}`,
                boxShadow: `0 0 28px ${meta.accent}44, inset 0 0 20px ${meta.accent}18`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                overflow: 'hidden',
              }}
            >
              {/* Circular Remaining-Time Ring with Conceptual Icon inside */}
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
                    fill="rgba(255,255,255,0.03)"
                    stroke="rgba(148,163,184,0.18)"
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
                    filter: `drop-shadow(0 0 10px ${meta.accent}88)`,
                  }}
                >
                  <ChapterVectorIcon idx={idx} size={34} color={meta.accent} />
                </div>
              </div>

              {/* Minimal conceptual label */}
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 900,
                  letterSpacing: 1.1,
                  color: C.white,
                  textTransform: 'uppercase',
                  opacity: interpolate(expandSp, [0.4, 1], [0, 1], { extrapolateLeft: 'clamp' }),
                }}
              >
                {meta.short}
              </div>
            </div>
          );
        }

        // Compact Iconic Node (Completed or Upcoming)
        return (
          <div
            key={idx}
            style={{
              position: 'relative',
              zIndex: 2,
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: isDone ? 'rgba(37,99,235,0.24)' : 'rgba(15,23,42,0.92)',
              border: `1.5px solid ${isDone ? C.blueLight : 'rgba(148,163,184,0.22)'}`,
              boxShadow: isDone ? '0 0 18px rgba(59,130,246,0.35)' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChapterVectorIcon
              idx={idx}
              size={22}
              color={isDone ? C.blueLight : '#64748B'}
            />
            {isDone && (
              <div
                style={{
                  position: 'absolute',
                  top: -3,
                  right: -3,
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: C.blue,
                  border: '2px solid #080C17',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  fontWeight: 900,
                  color: C.white,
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

// Dynamic Kinetic Subtitles Bar synced to first_minute_words.json
const KineticSpeechBar: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const sec = frame / fps;
  // Find active chunk of 6 words around current time
  let activeIdx = WORDS.findIndex((w) => sec >= w.s && sec <= w.e + 0.15);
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
        left: 44,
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
          background: 'rgba(8,12,23,0.88)',
          border: '1.5px solid rgba(96,165,250,0.28)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.55)',
        }}
      >
        {slice.map((item, idx) => {
          const isCurrent = sec >= item.s && sec <= item.e + 0.18;
          const isPast = sec > item.e + 0.18;
          return (
            <span
              key={`${groupStart}-${idx}`}
              style={{
                fontSize: isCurrent ? 28 : 25,
                fontWeight: isCurrent ? 900 : 700,
                color: isCurrent ? C.greenBright : isPast ? C.white : '#94A3B8',
                transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
                textShadow: isCurrent ? '0 0 18px rgba(74,222,128,0.55)' : 'none',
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

// Top Brand Pill + Live Audio Bars
const TopBar: React.FC<{ frame: number; tag: string }> = ({ frame, tag }) => (
  <div
    style={{
      position: 'absolute',
      top: 22,
      left: 44,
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
        background: 'rgba(15,23,42,0.86)',
        border: '1.5px solid rgba(96,165,250,0.3)',
      }}
    >
      <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 26, height: 26, borderRadius: 6 }} />
      <span style={{ fontSize: 18, fontWeight: 900, color: C.white }}>comparadois.com.br</span>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 18, marginLeft: 4 }}>
        {[0, 1, 2, 3].map((b) => {
          const h = 5 + Math.abs(Math.sin(frame / 4 + b * 1.3)) * 13;
          return <div key={b} style={{ width: 3.5, height: h, borderRadius: 2, background: C.greenBright }} />;
        })}
      </div>
    </div>

    <div
      style={{
        padding: '8px 18px',
        borderRadius: 999,
        background: 'rgba(34,197,94,0.14)',
        border: '1.5px solid rgba(74,222,128,0.38)',
        fontSize: 16,
        fontWeight: 800,
        color: C.greenBright,
        letterSpacing: 0.4,
      }}
    >
      {tag}
    </div>
  </div>
);

// Custom Rich Vector Illustrations
const WalletDrainVector: React.FC<{ frame: number }> = ({ frame }) => {
  const shake = Math.sin(frame * 0.65) * 4;
  const bill1Y = -((frame * 2.4) % 90);
  const bill2Y = -(((frame + 28) * 2.1) % 95);
  return (
    <svg width="260" height="240" viewBox="0 0 260 240" style={{ transform: `rotate(${shake * 0.4}deg)` }}>
      {/* Flying R$ bills */}
      <g transform={`translate(90, ${85 + bill1Y}) rotate(-14)`} opacity={1 + bill1Y / 100}>
        <rect x="0" y="0" width="76" height="40" rx="8" fill="#16A34A" stroke="#86EFAC" strokeWidth="2.5" />
        <text x="38" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily={FONT}>R$</text>
      </g>
      <g transform={`translate(135, ${95 + bill2Y}) rotate(18)`} opacity={1 + bill2Y / 105}>
        <rect x="0" y="0" width="72" height="38" rx="8" fill="#EF4444" stroke="#FCA5A5" strokeWidth="2.5" />
        <text x="36" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900" fontFamily={FONT}>-R$</text>
      </g>
      {/* Wallet body */}
      <rect x="34" y="106" width="192" height="114" rx="24" fill="#1E293B" stroke="#60A5FA" strokeWidth="4" />
      <rect x="48" y="90" width="164" height="32" rx="12" fill="#2563EB" />
      <rect x="164" y="144" width="68" height="42" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="3.5" />
      <circle cx="186" cy="165" r="8" fill="#F59E0B" />
      {/* Warning badge */}
      <g transform={`translate(182, 54) scale(${1 + Math.sin(frame / 4) * 0.08})`}>
        <polygon points="28,0 56,48 0,48" fill="#EF4444" stroke="#FEF08A" strokeWidth="3" strokeLinejoin="round" />
        <text x="28" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily={FONT}>!</text>
      </g>
    </svg>
  );
};

const ShieldBellVector: React.FC<{ frame: number }> = ({ frame }) => {
  const ringRot = Math.sin(frame * 0.55) * 14;
  return (
    <svg width="230" height="230" viewBox="0 0 230 230">
      <circle cx="115" cy="115" r={92 + Math.sin(frame / 6) * 6} fill="rgba(34,197,94,0.12)" stroke="#4ADE80" strokeWidth="2" strokeDasharray="8 8" />
      <path d="M115 28 L186 58 V116 C186 164 155 194 115 208 C75 194 44 164 44 116 V58 Z" fill="#0F291E" stroke="#22C55E" strokeWidth="5" />
      <g transform={`translate(115, 112) rotate(${ringRot}) translate(-115, -112)`}>
        <path d="M115 68 C94 68 82 82 82 104 V130 L70 144 H160 L148 130 V104 C148 82 136 68 115 68 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" />
        <circle cx="115" cy="154" r="10" fill="#FEF08A" />
      </g>
    </svg>
  );
};

const GoldenFilterVector: React.FC<{ frame: number }> = ({ frame }) => {
  const dropY = (frame * 3) % 52;
  return (
    <svg width="240" height="220" viewBox="0 0 240 220">
      {/* Bad pills filtered out */}
      <g transform={`translate(36, ${10 + dropY * 0.5})`} opacity={0.85}>
        <rect x="0" y="0" width="76" height="26" rx="13" fill="#7F1D1D" stroke="#EF4444" strokeWidth="2" />
        <text x="38" y="18" textAnchor="middle" fill="#FCA5A5" fontSize="13" fontWeight="900" fontFamily={FONT}>✗ TRAVA</text>
      </g>
      <g transform={`translate(128, ${18 + dropY * 0.4})`} opacity={0.85}>
        <rect x="0" y="0" width="84" height="26" rx="13" fill="#7F1D1D" stroke="#EF4444" strokeWidth="2" />
        <text x="42" y="18" textAnchor="middle" fill="#FCA5A5" fontSize="13" fontWeight="900" fontFamily={FONT}>✗ CARO</text>
      </g>
      {/* Golden Funnel */}
      <polygon points="34,68 206,68 144,136 144,186 96,172 96,136" fill="url(#goldFunnel)" stroke="#FDE047" strokeWidth="4" strokeLinejoin="round" />
      <defs>
        <linearGradient id="goldFunnel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Clean green gem coming out */}
      <g transform={`translate(120, ${188 + (dropY % 24) * 0.5})`}>
        <circle cx="0" cy="0" r="14" fill="#22C55E" stroke="#BBF7D0" strokeWidth="3" />
        <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily={FONT}>✓</text>
      </g>
    </svg>
  );
};

export const YoutubeCelulares2026HyperPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Dynamic background accent shifts with narrative mood
  let bgAccent = C.red;
  let topTag = 'GUIA 2026 · ALERTA DE BOLSO';
  if (sec >= 4.5 && sec < 10.5) { bgAccent = C.purple; topTag = 'O LABIRINTO DOS MODELOS'; }
  else if (sec >= 10.5 && sec < 15.2) { bgAccent = C.red; topTag = 'PREÇO INFLACIONADO · 2×'; }
  else if (sec >= 15.2 && sec < 20.5) { bgAccent = C.cyan; topTag = 'MOTOR COMPARADOIS AO VIVO'; }
  else if (sec >= 20.5 && sec < 29.5) { bgAccent = C.green; topTag = 'TOP 6 CUSTO-BENEFÍCIO 2026'; }
  else if (sec >= 29.5 && sec < 41.2) { bgAccent = C.blue; topTag = 'SEGREDO #1 · ECONOMIA REAL'; }
  else if (sec >= 41.2 && sec < 47.0) { bgAccent = C.red; topTag = 'SEGREDO #2 · ARMADILHA DE PREÇO'; }
  else if (sec >= 47.0 && sec < 50.8) { bgAccent = C.green; topTag = 'COMO ESCAPAR DA ARMADILHA'; }
  else if (sec >= 50.8) { bgAccent = C.amber; topTag = 'CAPÍTULO 02 · 3 FILTROS DE OURO'; }

  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.white }}>
      <Audio src={staticFile('yt_melhores_celulares_2026/voice_full.mp3')} />
      <HyperBackground frame={frame} accent={bgAccent} />
      <TopBar frame={frame} tag={topTag} />

      {/* ============================================================
          BEAT 1 (0.0s – 4.5s): "Comprar celular barato em 2026 pode sair muito caro pro seu bolso"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={0} endSec={4.5} enterFrom="zoom">
        {/* Giant background kinetic 2026 watermark */}
        <div
          style={{
            position: 'absolute',
            fontSize: 310,
            fontWeight: 900,
            color: 'transparent',
            WebkitTextStroke: '3px rgba(96,165,250,0.12)',
            transform: `translateX(${interpolate(frame, [0, 135], [-40, 40])}px)`,
            userSelect: 'none',
          }}
        >
          2026
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 48, zIndex: 2 }}>
          <WalletDrainVector frame={frame} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 960 }}>
            <div
              style={{
                alignSelf: 'flex-start',
                padding: '8px 20px',
                borderRadius: 999,
                background: C.amber,
                color: '#0F172A',
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 1,
                transform: `scale(${spring({ frame, fps, config: { damping: 12, stiffness: 200 } })})`,
              }}
            >
              ⚠️ CUIDADO AO COMPRAR EM 2026
            </div>
            <div style={{ fontSize: 74, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2 }}>
              CELULAR BARATO
            </div>
            <div
              style={{
                fontSize: 82,
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: -2,
                color: C.redBright,
                textShadow: '0 0 40px rgba(239,68,68,0.55)',
                transform: `scale(${spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 10, stiffness: 220 } })})`,
                transformOrigin: 'left center',
              }}
            >
              PODE SAIR CARO! 💸
            </div>
          </div>
        </div>
      </BeatStage>

      {/* ============================================================
          BEAT 2 (4.5s – 10.5s): "Dezenas de modelos da Samsung, Motorola e Xiaomi quase com o mesmo nome"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={4.5} endSec={10.5} enterFrom="right">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.amber, letterSpacing: 2 }}>
            SABE POR QUÊ?
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -1.5 }}>
            DEZENAS COM <span style={{ color: C.blueLight }}>QUASE O MESMO NOME</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 28, width: '100%', justifyContent: 'center' }}>
          {[
            {
              brand: 'SAMSUNG',
              color: '#3B82F6',
              models: ['Galaxy A35', 'Galaxy A36 5G', 'Galaxy A55', 'Galaxy A56 5G', 'Galaxy S24'],
              delay: 18,
            },
            {
              brand: 'MOTOROLA',
              color: '#A855F7',
              models: ['Moto G34', 'Moto G35 5G', 'Moto G54', 'Moto G84', 'Moto G85'],
              delay: 36,
            },
            {
              brand: 'XIAOMI',
              color: '#F59E0B',
              models: ['Redmi Note 13', 'Note 13 5G', 'Note 13 Pro', 'Note 14', 'Note 14 Pro'],
              delay: 54,
            },
          ].map((col, idx) => {
            const lf = Math.max(0, frame - Math.round(4.5 * fps) - col.delay);
            const sp = spring({ frame: lf, fps, config: { damping: 13, stiffness: 170 } });
            const floatY = Math.sin(frame / 14 + idx * 1.5) * 7;
            return (
              <div
                key={col.brand}
                style={{
                  flex: 1,
                  maxWidth: 420,
                  borderRadius: 24,
                  background: 'rgba(17,24,39,0.9)',
                  border: `2px solid ${col.color}`,
                  padding: '24px 22px',
                  transform: `translateY(${(1 - sp) * 70 + floatY}px) scale(${0.92 + sp * 0.08})`,
                  opacity: sp,
                  boxShadow: `0 16px 40px rgba(0,0,0,0.45)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span style={{ fontSize: 28, fontWeight: 900, color: col.color }}>{col.brand}</span>
                  <span style={{ fontSize: 24 }}>📱❓</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {col.models.map((m, mi) => {
                    const chipSp = spring({ frame: Math.max(0, lf - mi * 6), fps, config: { damping: 12, stiffness: 200 } });
                    return (
                      <div
                        key={m}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 12,
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.14)',
                          fontSize: 20,
                          fontWeight: 700,
                          transform: `scale(${chipSp})`,
                        }}
                      >
                        {m}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </BeatStage>

      {/* ============================================================
          BEAT 3 (10.5s – 15.2s): "Aparelho famoso custando quase o dobro do que realmente vale"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={10.5} endSec={15.2} enterFrom="bottom">
        {(() => {
          const lf = Math.max(0, frame - Math.round(10.5 * fps));
          const barFair = interpolate(lf, [8, 36], [0, 175], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const barInflated = interpolate(lf, [18, 56], [0, 390], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const stampSp = spring({ frame: Math.max(0, lf - 44), fps, config: { damping: 9, stiffness: 240 } });
          const livePrice = Math.round(interpolate(lf, [18, 60], [1499, 3586], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 60, width: '100%', justifyContent: 'center' }}>
              {/* Animated vertical bar comparison */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: 44,
                  height: 460,
                  padding: '28px 44px',
                  borderRadius: 28,
                  background: 'rgba(17,24,39,0.88)',
                  border: '1.5px solid rgba(148,163,184,0.2)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: C.greenBright }}>R$ 1.500</div>
                  <div
                    style={{
                      width: 120,
                      height: barFair,
                      borderRadius: '18px 18px 8px 8px',
                      background: `linear-gradient(180deg, ${C.greenBright}, ${C.green})`,
                      boxShadow: '0 0 30px rgba(34,197,94,0.4)',
                    }}
                  />
                  <div style={{ fontSize: 18, fontWeight: 800, color: C.muted }}>VALOR JUSTO</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontSize: 34, fontWeight: 900, color: C.redBright }}>
                    R$ {livePrice.toLocaleString('pt-BR')}
                  </div>
                  <div
                    style={{
                      width: 120,
                      height: barInflated,
                      borderRadius: '18px 18px 8px 8px',
                      background: `linear-gradient(180deg, ${C.redBright}, #B91C1C)`,
                      boxShadow: '0 0 40px rgba(239,68,68,0.55)',
                    }}
                  />
                  <div style={{ fontSize: 18, fontWeight: 800, color: C.redBright }}>HOJE NA LOJA</div>
                </div>
              </div>

              {/* Right kinetic callout */}
              <div style={{ maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div
                  style={{
                    alignSelf: 'flex-start',
                    padding: '10px 24px',
                    borderRadius: 14,
                    background: C.red,
                    fontSize: 36,
                    fontWeight: 900,
                    transform: `rotate(-4deg) scale(${stampSp})`,
                    boxShadow: '0 10px 30px rgba(239,68,68,0.5)',
                  }}
                >
                  🚨 QUASE O DOBRO!
                </div>
                <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.05, letterSpacing: -1.5 }}>
                  APARELHO FAMOSO <span style={{ color: C.redBright }}>CUSTANDO 2× MAIS</span>
                </div>
                <div style={{ fontSize: 26, fontWeight: 600, color: '#CBD5E1' }}>
                  Preços dinâmicos disparam sem avisar quem compra no impulso.
                </div>
              </div>
            </div>
          );
        })()}
      </BeatStage>

      {/* ============================================================
          BEAT 4 (15.2s – 20.5s): "A gente cruzou a ficha técnica completa e o menor preço real pelo ComparaDois"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={15.2} endSec={20.5} enterFrom="zoom">
        {(() => {
          const lf = Math.max(0, frame - Math.round(15.2 * fps));
          const rot = frame * 1.4;
          const nodes = [
            { label: 'BENCHMARK & CPU', icon: '⚡', x: -390, y: -150, c: C.blueLight, d: 10 },
            { label: 'TELA & CÂMERA', icon: '📸', x: 390, y: -150, c: C.purple, d: 22 },
            { label: 'BATERIA 5.000 mAh', icon: '🔋', x: -390, y: 150, c: C.greenBright, d: 34 },
            { label: 'MENOR PREÇO REAL', icon: '🏷️', x: 390, y: 150, c: C.amber, d: 46 },
          ];
          return (
            <div style={{ position: 'relative', width: 1200, height: 540, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* SVG connecting circuit lines */}
              <svg width="1200" height="540" viewBox="0 0 1200 540" style={{ position: 'absolute', inset: 0 }}>
                {nodes.map((n, i) => (
                  <line
                    key={i}
                    x1="600"
                    y1="270"
                    x2={600 + n.x}
                    y2={270 + n.y}
                    stroke={n.c}
                    strokeWidth="3"
                    strokeDasharray="10 8"
                    strokeDashoffset={-frame * 2.5}
                    opacity={0.65}
                  />
                ))}
                <circle cx="600" cy="270" r="145" fill="none" stroke="rgba(96,165,250,0.35)" strokeWidth="2.5" strokeDasharray="18 12" transform={`rotate(${rot} 600 270)`} />
                <circle cx="600" cy="270" r="185" fill="none" stroke="rgba(74,222,128,0.22)" strokeWidth="2" strokeDasharray="8 14" transform={`rotate(${-rot * 0.7} 600 270)`} />
              </svg>

              {/* Center Hub */}
              <div
                style={{
                  zIndex: 4,
                  width: 220,
                  height: 220,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #1E3A8A, #0F172A)',
                  border: `4px solid ${C.blueLight}`,
                  boxShadow: '0 0 60px rgba(37,99,235,0.6)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 78, height: 78, borderRadius: 16 }} />
                <div style={{ fontSize: 18, fontWeight: 900, color: C.white }}>CRUZAMENTO</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: C.greenBright }}>100% DADOS REAIS</div>
              </div>

              {/* 4 Satellite Nodes */}
              {nodes.map((n) => {
                const sp = spring({ frame: Math.max(0, lf - n.d), fps, config: { damping: 12, stiffness: 190 } });
                return (
                  <div
                    key={n.label}
                    style={{
                      position: 'absolute',
                      left: 600 + n.x - 165,
                      top: 270 + n.y - 44,
                      width: 330,
                      height: 88,
                      borderRadius: 20,
                      background: 'rgba(15,23,42,0.94)',
                      border: `2px solid ${n.c}`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '0 22px',
                      transform: `scale(${sp})`,
                      boxShadow: `0 12px 32px rgba(0,0,0,0.5)`,
                    }}
                  >
                    <span style={{ fontSize: 36 }}>{n.icon}</span>
                    <span style={{ fontSize: 22, fontWeight: 900, color: C.white }}>{n.label}</span>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </BeatStage>

      {/* ============================================================
          BEAT 5 (20.5s – 25.0s): "E separou os 6 melhores celulares custo-benefício pra comprar agora"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={20.5} endSec={25.0} enterFrom="zoom">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.greenBright, letterSpacing: 2 }}>
            SELEÇÃO OFICIAL · COMPARADOIS 2026
          </div>
          <div style={{ fontSize: 66, fontWeight: 900, letterSpacing: -2 }}>
            OS <span style={{ color: C.greenBright }}>6 MELHORES</span> CUSTO-BENEFÍCIO
          </div>
        </div>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'center' }}>
          {[
            { name: 'Moto G35', tag: 'R$ 1.202', img: 'moto_g35.webp', c: C.blueLight },
            { name: 'Galaxy A36', tag: 'R$ 1.398', img: 'galaxy_a36.webp', c: C.greenBright },
            { name: 'Moto G84', tag: '8/256 GB', img: 'moto_g84.webp', c: C.amber },
            { name: 'Note 13', tag: '108 MP', img: 'redmi_note_13.webp', c: C.amber },
            { name: 'Galaxy A56', tag: '#1 GERAL', img: 'galaxy_a56.webp', c: C.green },
            { name: 'Galaxy S24', tag: '6,2" TOPO', img: 'galaxy_s24.webp', c: C.purple },
          ].map((p, i) => {
            const lf = Math.max(0, frame - Math.round(20.5 * fps) - i * 8);
            const sp = spring({ frame: lf, fps, config: { damping: 11, stiffness: 190 } });
            const bob = Math.sin(frame / 10 + i * 0.9) * 10;
            const tilt = (i - 2.5) * 2.5;
            return (
              <div
                key={p.name}
                style={{
                  width: 220,
                  borderRadius: 22,
                  background: 'rgba(17,24,39,0.95)',
                  border: `2px solid ${p.c}`,
                  padding: '16px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                  transform: `translateY(${(1 - sp) * 120 + bob}px) rotate(${tilt}deg) scale(${sp})`,
                  boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
                }}
              >
                <div style={{ width: 175, height: 190, borderRadius: 16, background: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10 }}>
                  <Img src={staticFile(`yt_melhores_celulares_2026/${p.img}`)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 22, fontWeight: 900 }}>{p.name}</div>
                <div style={{ padding: '4px 12px', borderRadius: 999, background: p.c, color: '#080C17', fontSize: 16, fontWeight: 900 }}>
                  {p.tag}
                </div>
              </div>
            );
          })}
        </div>
      </BeatStage>

      {/* ============================================================
          BEAT 6 (25.0s – 29.5s): "Do mais barato com 5G até o topo de linha compacto"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={25.0} endSec={29.5} enterFrom="left">
        {(() => {
          const lf = Math.max(0, frame - Math.round(25.0 * fps));
          const arrowPct = interpolate(lf, [10, 65], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: '100%', justifyContent: 'center' }}>
              {/* Left: Moto G35 5G */}
              <div
                style={{
                  width: 440,
                  borderRadius: 28,
                  background: 'rgba(17,24,39,0.92)',
                  border: `2.5px solid ${C.greenBright}`,
                  padding: 28,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div style={{ padding: '6px 16px', borderRadius: 999, background: C.green, fontSize: 18, fontWeight: 900 }}>
                  📶 MAIS BARATO COM 5G
                </div>
                <div style={{ width: 220, height: 220, borderRadius: 20, background: C.white, padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Img src={staticFile('yt_melhores_celulares_2026/moto_g35.webp')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Moto G35 5G</div>
                <div style={{ fontSize: 42, fontWeight: 900, color: C.greenBright }}>R$ 1.202</div>
              </div>

              {/* Animated Spectrum Arrow */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: 260 }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.blueLight, letterSpacing: 1.5 }}>
                  TODOS OS BOLSOS
                </div>
                <div style={{ width: '100%', height: 14, borderRadius: 999, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${arrowPct}%`,
                      height: '100%',
                      background: `linear-gradient(90deg, ${C.greenBright}, ${C.blueLight}, ${C.purple})`,
                    }}
                  />
                </div>
                <div style={{ fontSize: 36 }}>💸 ➔ ⚡ ➔ 👑</div>
              </div>

              {/* Right: Galaxy S24 */}
              <div
                style={{
                  width: 440,
                  borderRadius: 28,
                  background: 'rgba(17,24,39,0.92)',
                  border: `2.5px solid ${C.purple}`,
                  padding: 28,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div style={{ padding: '6px 16px', borderRadius: 999, background: C.purple, fontSize: 18, fontWeight: 900 }}>
                  👑 TOPO DE LINHA COMPACTO
                </div>
                <div style={{ width: 220, height: 220, borderRadius: 20, background: C.white, padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Img src={staticFile('yt_melhores_celulares_2026/galaxy_s24.webp')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Galaxy S24</div>
                <div style={{ fontSize: 42, fontWeight: 900, color: '#D8B4FE' }}>6,2" · Exynos 2400</div>
              </div>
            </div>
          );
        })()}
      </BeatStage>

      {/* ============================================================
          BEAT 7 (29.5s – 36.2s): "Fica ligado em 2 coisas: #1 modelo muito mais barato que entrega quase tudo"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={29.5} endSec={36.2} enterFrom="zoom">
        {(() => {
          const lf = Math.max(0, frame - Math.round(29.5 * fps));
          const chips = [
            { t: '✓ Super AMOLED 120 Hz', d: 28 },
            { t: '✓ Brilho de 1.900 nits', d: 44 },
            { t: '✓ 5.000 mAh · Carga 45 W', d: 60 },
            { t: '✓ Proteção IP67 contra água', d: 76 },
          ];
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 54, width: '100%', justifyContent: 'center' }}>
              <div
                style={{
                  position: 'relative',
                  width: 390,
                  height: 470,
                  borderRadius: 30,
                  background: 'linear-gradient(160deg, rgba(34,197,94,0.22), rgba(17,24,39,0.95))',
                  border: `3px solid ${C.greenBright}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  padding: 24,
                  boxShadow: '0 0 60px rgba(34,197,94,0.25)',
                }}
              >
                <div style={{ position: 'absolute', top: -22, padding: '8px 22px', borderRadius: 999, background: C.green, fontSize: 22, fontWeight: 900 }}>
                  SEGREDO #1 🔥
                </div>
                <div style={{ width: 250, height: 270, borderRadius: 22, background: C.white, padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${Math.sin(frame / 9) * 8}px)` }}>
                  <Img src={staticFile('yt_melhores_celulares_2026/galaxy_a36.webp')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 32, fontWeight: 900 }}>Galaxy A36 5G</div>
                <div style={{ fontSize: 40, fontWeight: 900, color: C.greenBright }}>R$ 1.398</div>
              </div>

              <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: C.amber, letterSpacing: 1.5 }}>
                  FICA LIGADO NISSO 👇
                </div>
                <div style={{ fontSize: 60, fontWeight: 900, lineHeight: 1.04, letterSpacing: -1.5 }}>
                  MUITO MAIS BARATO E <span style={{ color: C.greenBright }}>ENTREGA QUASE TUDO!</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 8 }}>
                  {chips.map((ch) => {
                    const sp = spring({ frame: Math.max(0, lf - ch.d), fps, config: { damping: 12, stiffness: 200 } });
                    return (
                      <div
                        key={ch.t}
                        style={{
                          padding: '14px 18px',
                          borderRadius: 16,
                          background: 'rgba(34,197,94,0.14)',
                          border: '1.5px solid rgba(74,222,128,0.45)',
                          fontSize: 22,
                          fontWeight: 800,
                          color: C.white,
                          transform: `scale(${sp})`,
                        }}
                      >
                        {ch.t}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}
      </BeatStage>

      {/* ============================================================
          BEAT 8 (36.2s – 41.2s): "Lá no meio do vídeo vou abrir o comparador ao vivo pra mostrar qual vale a pena"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={36.2} endSec={41.2} enterFrom="right">
        <div
          style={{
            width: 1180,
            borderRadius: 28,
            background: '#F8FAFC',
            color: '#0F172A',
            overflow: 'hidden',
            boxShadow: '0 30px 90px rgba(0,0,0,0.65)',
            border: `4px solid ${C.blueLight}`,
          }}
        >
          {/* Browser bar */}
          <div style={{ background: '#E2E8F0', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#22C55E' }} />
            </div>
            <div style={{ background: C.white, padding: '6px 26px', borderRadius: 999, fontSize: 18, fontWeight: 800, color: '#334155' }}>
              🔒 comparadois.com.br/celular/galaxy-a36-vs-galaxy-a56
            </div>
            <div style={{ padding: '5px 14px', borderRadius: 999, background: C.red, color: C.white, fontSize: 15, fontWeight: 900 }}>
              ● AO VIVO NO MEIO DO VÍDEO
            </div>
          </div>

          {/* Battle teaser */}
          <div style={{ padding: '34px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Img src={staticFile('yt_melhores_celulares_2026/galaxy_a36.webp')} style={{ width: 140, height: 170, objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Galaxy A36 5G</div>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#16A34A' }}>R$ 1.398 (-26%)</div>
                <div style={{ marginTop: 8, padding: '6px 14px', borderRadius: 10, background: '#DCFCE7', color: '#166534', fontSize: 20, fontWeight: 900 }}>
                  Nota 9,5 / 10
                </div>
              </div>
            </div>

            <div
              style={{
                width: 110,
                height: 110,
                borderRadius: '50%',
                background: '#0F172A',
                color: C.white,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 44,
                fontWeight: 900,
                boxShadow: '0 0 36px rgba(37,99,235,0.55)',
                transform: `scale(${1 + Math.sin(frame / 5) * 0.08})`,
              }}
            >
              VS
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20, textAlign: 'right' }}>
              <div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>Galaxy A56 5G</div>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#2563EB' }}>R$ 1.900</div>
                <div style={{ marginTop: 8, padding: '6px 14px', borderRadius: 10, background: '#DBEAFE', color: '#1E40AF', fontSize: 20, fontWeight: 900 }}>
                  +49% AnTuTu ⚡
                </div>
              </div>
              <Img src={staticFile('yt_melhores_celulares_2026/galaxy_a56.webp')} style={{ width: 140, height: 170, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </BeatStage>

      {/* ============================================================
          BEAT 9 (41.2s – 47.0s): "Segundo: dois celulares populares estão com o preço inflacionado hoje"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={41.2} endSec={47.0} enterFrom="drop">
        <div
          style={{
            padding: '10px 28px',
            borderRadius: 999,
            background: C.red,
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: 1.2,
            marginBottom: 18,
            boxShadow: '0 0 35px rgba(239,68,68,0.6)',
          }}
        >
          🚨 SEGREDO #2 · PREÇO INFLACIONADO HOJE!
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 28, textAlign: 'center' }}>
          NÃO CAIA NESSA <span style={{ color: C.redBright }}>ARMADILHA DAS LOJAS</span>
        </div>

        <div style={{ display: 'flex', gap: 36, width: '100%', justifyContent: 'center' }}>
          {[
            { name: 'Moto G84', img: 'moto_g84.webp', bad: 'R$ 1.999', fair: 'Justo: R$ 1.300 – 1.500' },
            { name: 'Redmi Note 13', img: 'redmi_note_13.webp', bad: 'R$ 3.586', fair: 'Justo: abaixo de R$ 1.500' },
          ].map((item, idx) => (
            <div
              key={item.name}
              style={{
                width: 560,
                borderRadius: 26,
                background: 'linear-gradient(145deg, rgba(127,29,29,0.42), rgba(17,24,39,0.95))',
                border: `2.5px solid ${C.redBright}`,
                padding: 26,
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                transform: `translateY(${Math.sin(frame / 8 + idx * 2) * 6}px)`,
              }}
            >
              <div style={{ width: 150, height: 180, borderRadius: 18, background: C.white, padding: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Img src={staticFile(`yt_melhores_celulares_2026/${item.img}`)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 32, fontWeight: 900 }}>{item.name}</div>
                <div style={{ fontSize: 52, fontWeight: 900, color: C.redBright, lineHeight: 1 }}>{item.bad} 📈</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.greenBright }}>✓ {item.fair}</div>
              </div>
            </div>
          ))}
        </div>
      </BeatStage>

      {/* ============================================================
          BEAT 10 (47.0s – 50.8s): "Vou te mostrar como não cair nessa armadilha. Bora direto ao ponto!"
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={47.0} endSec={50.8} enterFrom="zoom">
        {sec < 49.3 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
            <ShieldBellVector frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 760 }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5 }}>
                SEU ESCUDO NO COMPARADOIS
              </div>
              <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.05 }}>
                ALERTA DE PREÇO <span style={{ color: C.amber }}>100% GRÁTIS</span>
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#CBD5E1' }}>
                O site te avisa quando o preço despencar pra faixa justa!
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              letterSpacing: -2.5,
              color: C.greenBright,
              textShadow: '0 0 50px rgba(74,222,128,0.65)',
              transform: `scale(${spring({ frame: Math.max(0, frame - Math.round(49.3 * fps)), fps, config: { damping: 10, stiffness: 250 } })})`,
            }}
          >
            BORA DIRETO AO PONTO! ⚡
          </div>
        )}
      </BeatStage>

      {/* ============================================================
          BEAT 11 (50.8s – 56.5s): "Antes de olhar qualquer modelo, segura essa regra de ouro..."
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={50.8} endSec={56.5} enterFrom="bottom">
        <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
          <GoldenFilterVector frame={frame} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 820 }}>
            <div
              style={{
                alignSelf: 'flex-start',
                padding: '8px 22px',
                borderRadius: 999,
                background: C.amber,
                color: '#080C17',
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 1.5,
              }}
            >
              CAPÍTULO 02 · REGRA DE OURO
            </div>
            <div style={{ fontSize: 68, fontWeight: 900, lineHeight: 1.04, letterSpacing: -2 }}>
              NÃO JOGUE <span style={{ color: C.amber }}>DINHEIRO FORA!</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 600, color: '#CBD5E1' }}>
              Aplique estes 3 filtros antes de olhar qualquer celular em 2026.
            </div>
          </div>
        </div>
      </BeatStage>

      {/* ============================================================
          BEAT 12 (56.5s – 60.0s): "Celular que não vai travar daqui a 2 anos: 3 filtros básicos. Primeiro: memória..."
         ============================================================ */}
      <BeatStage frame={frame} fps={fps} startSec={56.5} endSec={60.5} enterFrom="zoom">
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28, textAlign: 'center' }}>
          OS <span style={{ color: C.greenBright }}>3 FILTROS</span> QUE EVITAM TRAVAR EM 2 ANOS
        </div>
        <div style={{ display: 'flex', gap: 28, width: '100%', justifyContent: 'center' }}>
          {[
            { num: '01', title: 'MEMÓRIA RAM', sub: '6 GB ou 8 GB (foco!)', icon: '🧠', color: C.greenBright, active: sec >= 58.8, d: 6 },
            { num: '02', title: 'ARMAZENAMENTO', sub: '128 GB ou 256 GB', icon: '💾', color: C.blueLight, active: false, d: 20 },
            { num: '03', title: 'BATERIA + 5G', sub: '5.000 mAh + NFC', icon: '🔋', color: C.amber, active: false, d: 34 },
          ].map((f) => {
            const lf = Math.max(0, frame - Math.round(56.5 * fps) - f.d);
            const sp = spring({ frame: lf, fps, config: { damping: 12, stiffness: 200 } });
            return (
              <div
                key={f.num}
                style={{
                  flex: 1,
                  maxWidth: 420,
                  borderRadius: 26,
                  background: f.active ? 'rgba(34,197,94,0.18)' : 'rgba(17,24,39,0.92)',
                  border: `3px solid ${f.active ? C.greenBright : 'rgba(148,163,184,0.25)'}`,
                  padding: '32px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 14,
                  transform: `scale(${sp * (f.active ? 1.06 : 1)})`,
                  boxShadow: f.active ? '0 0 50px rgba(34,197,94,0.4)' : '0 14px 36px rgba(0,0,0,0.45)',
                }}
              >
                <div style={{ fontSize: 64 }}>{f.icon}</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: f.color, letterSpacing: 2 }}>FILTRO {f.num}</div>
                <div style={{ fontSize: 32, fontWeight: 900 }}>{f.title}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#CBD5E1' }}>{f.sub}</div>
              </div>
            );
          })}
        </div>
      </BeatStage>

      <KineticSpeechBar frame={frame} fps={fps} />
      <RightVerticalHud frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};
