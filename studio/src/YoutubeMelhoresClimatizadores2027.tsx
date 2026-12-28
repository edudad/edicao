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
import chaptersData from '../public/yt_melhores_climatizadores_2027/chapters.json';
import fullWordsData from '../public/yt_melhores_climatizadores_2027/voice_full.words.json';

const FONT = "'Inter', 'Segoe UI', system-ui, sans-serif";

// Official Light Tech Palette (ComparaDois DNA)
const L = {
  bgTop: '#F8FAFC',
  bgBottom: '#EFF6FF',
  card: 'rgba(255, 255, 255, 0.92)',
  cardSolid: '#FFFFFF',
  ink: '#0F172A',
  inkSub: '#334155',
  muted: '#64748B',
  border: 'rgba(15, 23, 42, 0.10)',
  shadow: '0 18px 48px rgba(15, 23, 42, 0.09)',
  shadowStrong: '0 24px 64px rgba(15, 23, 42, 0.14)',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  cyan: '#0891B2',
  cyanSoft: '#CFFAFE',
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
  { short: 'ABERTURA', accent: L.cyan },
  { short: '3 REGRAS', accent: L.amber },
  { short: 'WAP 3L', accent: L.blue },
  { short: 'ELGIN 7,5L', accent: L.green },
  { short: 'DUELO VS', accent: L.blue },
  { short: '60L VS 30L', accent: L.amber },
  { short: 'AMVOX 130L', accent: L.purple },
  { short: 'RESUMO', accent: L.green },
];

// Custom conceptual vector SVG icons for each Air Cooler chapter
const ChapterVectorIcon: React.FC<{ idx: number; size: number; color: string }> = ({ idx, size, color }) => {
  const p = {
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
    case 0: // Snowflake / Cool Breeze
      return (
        <svg {...p}>
          <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
        </svg>
      );
    case 1: // 3 Rules / Checklist Shield
      return (
        <svg {...p}>
          <path d="M12 2L4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 2: // Water Drop (3L Compact)
      return (
        <svg {...p}>
          <path d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0 0 12 0c0-4.8-6-11.5-6-11.5z" fill={color} fillOpacity="0.15" />
        </svg>
      );
    case 3: // Crown (#1 Elgin)
      return (
        <svg {...p}>
          <path d="M3 17l2-9 5 4 2-6 2 6 5-4 2 9z" />
          <path d="M4 20h16" />
        </svg>
      );
    case 4: // Lightning Duel (Elgin vs WAP)
      return (
        <svg {...p}>
          <polygon points="13,2 4,14 11.5,14 10.5,22 20,10 12.5,10" fill={color} fillOpacity="0.18" />
        </svg>
      );
    case 5: // Wind Waves (60L vs 30L)
      return (
        <svg {...p}>
          <path d="M3 8h11a3 3 0 1 0-3-3" />
          <path d="M3 12h15a3 3 0 1 1-3 3" />
          <path d="M3 16h8a2.5 2.5 0 1 1-2.5 2.5" />
        </svg>
      );
    case 6: // Building / Large Commercial Area (130L)
      return (
        <svg {...p}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h6" />
        </svg>
      );
    default: // Trophy Summary
      return (
        <svg {...p}>
          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3" />
        </svg>
      );
  }
};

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
  const op =
    interpolate(frame, [sf - 2, sf + 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [ef - 6, ef + 2], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const drift = 1 + interpolate(local, [0, Math.max(1, ef - sf)], [0, 0.02], { extrapolateRight: 'clamp' });

  let tx = 0;
  let ty = 0;
  let sc = 1;
  if (enterFrom === 'zoom') sc = interpolate(sp, [0, 1], [0.87, 1]);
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
        opacity: op,
        transform: `translate(${tx}px, ${ty}px) scale(${sc * drift})`,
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

const LightTechBackground: React.FC<{ frame: number; accent: string }> = ({ frame, accent }) => {
  const gridShift = (frame * 0.9) % 52;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(145deg, ${L.bgTop} 0%, #F1F5F9 50%, ${L.bgBottom} 100%)`, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage:
            'linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          transform: `translate(${-gridShift}px, ${-gridShift * 0.45}px)`,
        }}
      />
      <div style={{ position: 'absolute', left: -120 + Math.sin(frame / 44) * 70, top: -140 + Math.cos(frame / 38) * 50, width: 760, height: 760, borderRadius: '50%', background: accent, opacity: 0.12, filter: 'blur(95px)' }} />
      <div style={{ position: 'absolute', right: 140 + Math.cos(frame / 50) * 80, bottom: -180 + Math.sin(frame / 42) * 55, width: 680, height: 680, borderRadius: '50%', background: L.cyan, opacity: 0.11, filter: 'blur(95px)' }} />
    </AbsoluteFill>
  );
};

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
        background: 'rgba(255, 255, 255, 0.86)',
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
      <div style={{ position: 'absolute', top: 52, bottom: 52, left: '50%', width: 2.5, transform: 'translateX(-50%)', background: 'rgba(15,23,42,0.10)', borderRadius: 99, zIndex: 0 }} />

      {CHAPTER_META.map((meta, idx) => {
        const ch = chaptersData.chapters[idx];
        const isDone = idx < activeIdx;
        const isActive = idx === activeIdx;

        const chLocal = Math.max(0, frame - Math.round(ch.startSec * fps));
        const expandSp = isActive ? spring({ frame: chLocal, fps, config: { damping: 14, stiffness: 145 } }) : 0;
        const remRatio = isActive ? Math.max(0, Math.min(1, 1 - Math.max(0, sec - ch.startSec) / Math.max(0.1, ch.durationSec))) : 0;

        const ringSize = 84;
        const ringR = 35;
        const circ = 2 * Math.PI * ringR;

        if (isActive) {
          const cardH = interpolate(expandSp, [0, 1], [62, 160]);
          const pulse = 1 + Math.sin(frame / 10) * 0.06;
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
              <div style={{ position: 'relative', width: ringSize, height: ringSize, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`} style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx={ringSize / 2} cy={ringSize / 2} r={ringR} fill={`${meta.accent}10`} stroke="rgba(15,23,42,0.09)" strokeWidth="6.5" />
                  <circle cx={ringSize / 2} cy={ringSize / 2} r={ringR} fill="none" stroke={meta.accent} strokeWidth="6.5" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - remRatio)} />
                </svg>
                <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pulse})` }}>
                  <ChapterVectorIcon idx={idx} size={32} color={meta.accent} />
                </div>
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 900, letterSpacing: 1.0, color: L.ink, textTransform: 'uppercase', opacity: interpolate(expandSp, [0.35, 1], [0, 1], { extrapolateLeft: 'clamp' }) }}>
                {meta.short}
              </div>
            </div>
          );
        }

        return (
          <div key={idx} style={{ position: 'relative', zIndex: 2, width: 52, height: 52, borderRadius: '50%', background: isDone ? L.blueSoft : L.cardSolid, border: `1.5px solid ${isDone ? L.blue : 'rgba(15,23,42,0.12)'}`, boxShadow: '0 4px 12px rgba(15,23,42,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChapterVectorIcon idx={idx} size={22} color={isDone ? L.blue : '#94A3B8'} />
            {isDone && (
              <div style={{ position: 'absolute', top: -3, right: -3, width: 18, height: 18, borderRadius: '50%', background: L.blue, border: '2px solid #FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 900, color: L.white }}>
                ✓
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const KineticSpeechBar: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const sec = frame / fps;
  let activeIdx = WORDS.findIndex((w) => sec >= w.s && sec <= w.e + 0.16);
  if (activeIdx === -1) activeIdx = WORDS.findIndex((w) => w.s > sec) - 1;
  if (activeIdx < 0) return null;

  const groupStart = Math.floor(activeIdx / 6) * 6;
  const slice = WORDS.slice(groupStart, groupStart + 6);
  if (slice.length === 0) return null;

  return (
    <div style={{ position: 'absolute', bottom: 22, left: 42, right: STAGE_RIGHT, display: 'flex', justifyContent: 'center', zIndex: 35 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 26px', borderRadius: 999, background: 'rgba(15,23,42,0.90)', border: '1.5px solid rgba(37,99,235,0.35)', boxShadow: '0 12px 32px rgba(15,23,42,0.22)' }}>
        {slice.map((item, idx) => {
          const isCur = sec >= item.s && sec <= item.e + 0.18;
          const isPast = sec > item.e + 0.18;
          return (
            <span key={`${groupStart}-${idx}`} style={{ fontSize: isCur ? 27 : 24, fontWeight: isCur ? 900 : 700, color: isCur ? '#4ADE80' : isPast ? L.white : '#94A3B8', transform: isCur ? 'scale(1.06)' : 'scale(1)' }}>
              {item.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const TopBar: React.FC<{ frame: number; tag: string; accent: string }> = ({ frame, tag, accent }) => (
  <div style={{ position: 'absolute', top: 22, left: 42, right: STAGE_RIGHT, display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 35 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 18px', borderRadius: 999, background: L.card, border: `1.5px solid ${L.border}`, boxShadow: '0 6px 20px rgba(15,23,42,0.07)' }}>
      <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 26, height: 26, borderRadius: 6 }} />
      <span style={{ fontSize: 18, fontWeight: 900, color: L.ink }}>comparadois.com.br</span>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 18, marginLeft: 4 }}>
        {[0, 1, 2, 3].map((b) => (
          <div key={b} style={{ width: 3.5, height: 5 + Math.abs(Math.sin(frame / 4 + b * 1.3)) * 13, borderRadius: 2, background: L.blue }} />
        ))}
      </div>
    </div>
    <div style={{ padding: '8px 18px', borderRadius: 999, background: L.card, border: `1.5px solid ${accent}44`, boxShadow: '0 6px 20px rgba(15,23,42,0.06)', fontSize: 15.5, fontWeight: 900, color: accent }}>
      {tag}
    </div>
  </div>
);

const CoolerHeroBeat: React.FC<{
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
    <div style={{ width: 410, height: 495, borderRadius: 32, background: L.cardSolid, border: `3px solid ${accent}`, boxShadow: `0 24px 60px ${accent}24`, padding: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, position: 'relative' }}>
      <div style={{ position: 'absolute', top: -20, padding: '8px 22px', borderRadius: 999, background: accent, color: L.white, fontSize: 19, fontWeight: 900 }}>{badge}</div>
      <div style={{ width: 290, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${Math.sin(frame / 10) * 8}px)` }}>
        <Img src={staticFile(`yt_melhores_climatizadores_2027/${img}`)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
      <div style={{ fontSize: 40, fontWeight: 900, color: accent, whiteSpace: 'nowrap' }}>{price}</div>
    </div>

    <div style={{ maxWidth: 740, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 23, fontWeight: 900, color: accent, letterSpacing: 1.3 }}>{sub}</div>
      <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.03, letterSpacing: -2, color: L.ink }}>{title}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 8 }}>
        {chips.map((c) => (
          <div key={c} style={{ padding: '13px 22px', borderRadius: 16, background: L.cardSolid, border: `2px solid ${accent}44`, boxShadow: '0 8px 22px rgba(15,23,42,0.06)', fontSize: 22, fontWeight: 800, color: L.ink }}>
            {c}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const YoutubeMelhoresClimatizadores2027: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  let accent = L.cyan;
  let tag = 'GUIA 2027 · CLIMATIZADORES DE AR';
  if (sec < 59.2) { accent = L.cyan; tag = 'CAP. 01 · ABERTURA & OS 6 MODELOS'; }
  else if (sec < 123.8) { accent = L.amber; tag = 'CAP. 02 · 3 REGRAS ANTES DE COMPRAR'; }
  else if (sec < 174.6) { accent = L.blue; tag = 'CAP. 03 · #3 WAP AIR FRESH 3L'; }
  else if (sec < 229.7) { accent = L.green; tag = 'CAP. 04 · #1 ELGIN FCE75BR 7,5L'; }
  else if (sec < 298.2) { accent = L.blue; tag = 'CAP. 05 · #2 WAP 5 EM 1 + DUELO AO VIVO'; }
  else if (sec < 360.3) { accent = L.amber; tag = 'CAP. 06 · #4 AGRATTO 60L VS #5 AMVOX 30L'; }
  else if (sec < 416.2) { accent = L.purple; tag = 'CAP. 07 · #6 AMVOX ACL 130 (130L)'; }
  else { accent = L.green; tag = 'CAP. 08 · MAPA FINAL POR AMBIENTE'; }

  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: L.ink }}>
      <Audio src={staticFile('yt_melhores_climatizadores_2027/voice_full.mp3')} />
      <LightTechBackground frame={frame} accent={accent} />
      <TopBar frame={frame} tag={tag} accent={accent} />

      {/* ====================================================================
          CAP 01 (0.0s – 59.2s): HOOK + 6 MODELS + 2 SURPRISES
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={0} endSec={14.5} enterFrom="zoom">
        <div style={{ padding: '10px 26px', borderRadius: 999, background: L.redSoft, border: `2px solid ${L.red}`, color: L.red, fontSize: 22, fontWeight: 900, marginBottom: 18 }}>
          ❄️ VERDADE SINCERA ANTES DE COMPRAR
        </div>
        <div style={{ fontSize: 70, fontWeight: 900, textAlign: 'center', lineHeight: 1.04, letterSpacing: -2, maxWidth: 1120 }}>
          CLIMATIZADOR GELA IGUAL <span style={{ color: L.blue }}>AR-CONDICIONADO?</span>
        </div>
        <div style={{ marginTop: 28, padding: '18px 44px', borderRadius: 24, background: L.red, color: L.white, fontSize: 56, fontWeight: 900, transform: `scale(${spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 10, stiffness: 220 } })})` }}>
          NÃO! (E É POR ISSO QUE MUITA GENTE ERRA)
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={14.5} endSec={27.5} enterFrom="right">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.cyan, letterSpacing: 2, marginBottom: 10 }}>POR QUE ELE VALE MUITO A PENA?</div>
        <div style={{ fontSize: 58, fontWeight: 900, marginBottom: 30, textAlign: 'center' }}>
          CONFORTO REAL <span style={{ color: L.green }}>GASTANDO UMA FRAÇÃO DA LUZ</span>
        </div>
        <div style={{ display: 'flex', gap: 28, width: 1200 }}>
          {[
            { i: '💧', t: 'Umidifica o Ar Seco', s: 'Evaporação de água refresca sem ressecar', c: L.cyan },
            { i: '⚡', t: 'Só 60 W a 270 W', s: 'Conta de luz minúscula vs split', c: L.green },
            { i: '🧱', t: 'Zero Obra na Parede', s: 'Plugou na tomada, encheu de água e pronto', c: L.blue },
          ].map((x, idx) => (
            <div key={x.t} style={{ flex: 1, padding: 30, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${x.c}`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, transform: `translateY(${Math.sin(frame / 10 + idx) * 6}px)` }}>
              <span style={{ fontSize: 62 }}>{x.i}</span>
              <div style={{ fontSize: 28, fontWeight: 900, color: x.c, textAlign: 'center' }}>{x.t}</div>
              <div style={{ fontSize: 21, fontWeight: 600, color: L.inkSub, textAlign: 'center' }}>{x.s}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={27.5} endSec={42.5} enterFrom="zoom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.blue, letterSpacing: 2, marginBottom: 6 }}>SELEÇÃO OFICIAL · COMPARADOIS 2027</div>
        <div style={{ fontSize: 60, fontWeight: 900, marginBottom: 26 }}>OS <span style={{ color: L.cyan }}>6 MELHORES</span> CLIMATIZADORES DE AR</div>
        <div style={{ display: 'flex', gap: 18, justifyContent: 'center' }}>
          {[
            { n: 'WAP 3L', p: 'R$ 597', img: 'wap_air_fresh.webp', c: L.blue },
            { n: 'Elgin 7,5L', p: 'R$ 640', img: 'elgin_fce75br.jpg', c: L.green },
            { n: 'WAP 5 em 1', p: 'R$ 688', img: 'wap_clima_comfort.jpg', c: L.amber },
            { n: 'Agratto 60L', p: 'R$ 727', img: 'agratto_clin_60.jpg', c: L.cyan },
            { n: 'Amvox 30L', p: 'R$ 850', img: 'amvox_acl_030.jpg', c: L.blue },
            { n: 'Amvox 130L', p: 'R$ 2.866', img: 'amvox_acl_130.jpg', c: L.purple },
          ].map((m, idx) => (
            <div key={m.n} style={{ width: 226, padding: '16px 14px', borderRadius: 24, background: L.cardSolid, border: `2.5px solid ${m.c}`, boxShadow: L.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, transform: `translateY(${Math.sin(frame / 10 + idx * 0.9) * 8}px)` }}>
              <Img src={staticFile(`yt_melhores_climatizadores_2027/${m.img}`)} style={{ width: 170, height: 185, objectFit: 'contain' }} />
              <div style={{ fontSize: 22, fontWeight: 900 }}>{m.n}</div>
              <div style={{ padding: '4px 14px', borderRadius: 999, background: m.c, color: L.white, fontSize: 16, fontWeight: 900 }}>{m.p}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={42.5} endSec={59.2} enterFrom="bottom">
        <div style={{ fontSize: 24, fontWeight: 900, color: L.amber, letterSpacing: 2, marginBottom: 10 }}>FICA LIGADO EM 2 SURPRESAS DESSE GUIA 👇</div>
        <div style={{ display: 'flex', gap: 36, width: 1220 }}>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `3px solid ${L.green}`, boxShadow: L.shadowStrong }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: L.green, marginBottom: 10 }}>SURPRESA #1 · DUELO DE R$ 48</div>
            <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.1, marginBottom: 14 }}>Elgin 7,5L vs WAP 5 em 1</div>
            <div style={{ fontSize: 23, fontWeight: 600, color: L.inkSub }}>
              Duelo ao vivo no comparador: 60 W + ionizador contra função aquecedor!
            </div>
          </div>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `3px solid ${L.amber}`, boxShadow: L.shadowStrong }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: L.amber, marginBottom: 10 }}>SURPRESA #2 · PREÇO INVERTIDO!</div>
            <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.1, marginBottom: 14 }}>60L MAIS BARATO QUE 30L</div>
            <div style={{ fontSize: 23, fontWeight: 600, color: L.inkSub }}>
              O gigante Agratto de 60L custa menos que o Amvox de 30L!
            </div>
          </div>
        </div>
      </Beat>

      {/* ====================================================================
          CAP 02 (59.2s – 123.8s): 3 REGRAS ANTES DE COMPRAR
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={59.2} endSec={83.5} enterFrom="left">
        <div style={{ padding: '8px 22px', borderRadius: 999, background: L.amberSoft, border: `2px solid ${L.amber}`, color: '#92400E', fontSize: 21, fontWeight: 900, marginBottom: 12 }}>
          REGRA 01 · COMO ELE FUNCIONA
        </div>
        <div style={{ fontSize: 58, fontWeight: 900, marginBottom: 28, textAlign: 'center' }}>
          EVAPORAÇÃO DA ÁGUA = <span style={{ color: L.cyan }}>AR FRESCO + ÚMIDO</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, width: 1200, justifyContent: 'center' }}>
          {[
            { icon: '🌡️', t: 'Ar Quente Entra', s: 'Sem gás nem compressor', c: L.red },
            { icon: '💧', t: 'Passa na Água Gelada', s: 'Colmeia evaporativa', c: L.cyan },
            { icon: '🌬️', t: 'Sai Fresco & Úmido', s: 'Só 60 W a 270 W no frio!', c: L.green },
          ].map((step, i) => (
            <React.Fragment key={step.t}>
              <div style={{ flex: 1, padding: 28, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${step.c}`, boxShadow: L.shadow, textAlign: 'center' }}>
                <div style={{ fontSize: 58 }}>{step.icon}</div>
                <div style={{ fontSize: 27, fontWeight: 900, color: step.c, marginTop: 8 }}>{step.t}</div>
                <div style={{ fontSize: 20, fontWeight: 600, color: L.inkSub, marginTop: 6 }}>{step.s}</div>
              </div>
              {i < 2 && <div style={{ fontSize: 44, fontWeight: 900, color: L.blue }}>➔</div>}
            </React.Fragment>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={83.5} endSec={107.5} enterFrom="right">
        <div style={{ padding: '8px 22px', borderRadius: 999, background: L.blueSoft, border: `2px solid ${L.blue}`, color: L.blue, fontSize: 21, fontWeight: 900, marginBottom: 12 }}>
          REGRA 02 · RESERVATÓRIO PELO TAMANHO DO AMBIENTE
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 28 }}>ESCOLHA A LITRAGEM CERTA!</div>
        <div style={{ display: 'flex', gap: 28, width: 1220 }}>
          {[
            { l: '3 L a 9 L', env: 'Quarto & Home Office', desc: 'Compactos, baixo consumo e ótima autonomia noturna', c: L.green },
            { l: '30 L a 60 L', env: 'Salas, Varandas & Lojas', desc: 'Vazão forte de 3.000 a 4.000 m³/h pro turno inteiro', c: L.blue },
            { l: '100 L+', env: 'Galpões & Academias', desc: 'Alta vazão industrial (7.500 m³/h) para áreas abertas', c: L.purple },
          ].map((b) => (
            <div key={b.l} style={{ flex: 1, padding: 32, borderRadius: 28, background: L.cardSolid, border: `3px solid ${b.c}`, boxShadow: L.shadow }}>
              <div style={{ fontSize: 48, fontWeight: 900, color: b.c }}>{b.l}</div>
              <div style={{ fontSize: 28, fontWeight: 900, marginTop: 8 }}>{b.env}</div>
              <div style={{ fontSize: 21, fontWeight: 600, color: L.inkSub, marginTop: 10, lineHeight: 1.45 }}>{b.desc}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={107.5} endSec={123.8} enterFrom="drop">
        <div style={{ padding: '10px 28px', borderRadius: 999, background: L.red, color: L.white, fontSize: 24, fontWeight: 900, marginBottom: 16 }}>
          🚨 REGRA 03 · O ERRO CLÁSSICO DE TODO MUNDO!
        </div>
        <div style={{ fontSize: 66, fontWeight: 900, textAlign: 'center', lineHeight: 1.05, maxWidth: 1120 }}>
          JANELA SEMPRE <span style={{ color: L.green }}>PARCIALMENTE ABERTA!</span> 🪟💨
        </div>
        <div style={{ marginTop: 22, padding: '22px 38px', borderRadius: 24, background: L.cardSolid, border: `2.5px solid ${L.green}`, boxShadow: L.shadow, fontSize: 26, fontWeight: 700, color: L.inkSub, textAlign: 'center', maxWidth: 980 }}>
          Diferente do ar-condicionado, o climatizador precisa renovar o ar para evaporar a água direito e não deixar o ambiente abafado!
        </div>
      </Beat>

      {/* ====================================================================
          CAP 03 (123.8s – 174.6s): #3 WAP AIR FRESH 3L
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={123.8} endSec={152.5} enterFrom="right">
        <CoolerHeroBeat
          frame={frame}
          badge="#3 · MAIS BARATO E COMPACTO"
          title="WAP Air Fresh 3L"
          price="R$ 597,00"
          sub="PORTA DE ENTRADA PARA HOME OFFICE E QUARTO PEQUENO"
          img="wap_air_fresh.webp"
          accent={L.blue}
          chips={['⚡ Apenas 65 W', '💧 Tanque 3 Litros', '🎚️ 3 Velocidades', '📦 Compacto']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={152.5} endSec={174.6} enterFrom="zoom">
        <div style={{ display: 'flex', gap: 34, width: 1200 }}>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `2.5px solid ${L.amber}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: L.amber, marginBottom: 14 }}>⚠️ PONTOS DE ATENÇÃO</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: L.ink, lineHeight: 1.7 }}>
              • Tanque de 3 L pede reabastecimento mais frequente<br />• Sem controle remoto<br />• Sem timer e sem ionizador
            </div>
          </div>
          <div style={{ flex: 1.1, padding: 34, borderRadius: 28, background: 'linear-gradient(145deg, #DCFCE7, #FFFFFF)', border: `3px solid ${L.green}`, boxShadow: L.shadowStrong }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: L.green, marginBottom: 10 }}>POR APENAS +R$ 44... 🚀</div>
            <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 1.1, marginBottom: 14 }}>
              Você dá um salto gigante pro #1 da lista!
            </div>
            <div style={{ fontSize: 23, fontWeight: 700, color: L.inkSub }}>
              Mais que o dobro do tanque + controle + timer + ionizador!
            </div>
          </div>
        </div>
      </Beat>

      {/* ====================================================================
          CAP 04 (174.6s – 229.7s): #1 ELGIN FCE75BR 7,5L
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={174.6} endSec={202.5} enterFrom="right">
        <CoolerHeroBeat
          frame={frame}
          badge="#1 · MELHOR ESCOLHA GERAL"
          title="Elgin FCE75BR 7,5L"
          price="R$ 640,90"
          sub="CAMPEÃO DE EQUILÍBRIO PARA QUARTO E SALA · NOTA 9,1"
          img="elgin_fce75br.jpg"
          accent={L.green}
          chips={['⚡ Incríveis 60 W', '💧 Tanque 7,5 L', '🏆 Nota 9,1/10', '💰 Só +R$ 44 vs 3L']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={202.5} endSec={229.7} enterFrom="bottom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 2, marginBottom: 8 }}>PACOTE COMPLETO DE CONFORTO NOTURNO</div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28 }}>TUDO QUE FAZ DIFERENÇA NO QUARTO ✓</div>
        <div style={{ display: 'flex', gap: 26, width: 1220 }}>
          {[
            { i: '🎮', t: 'Controle Remoto', s: 'Mude as 3 velocidades sem levantar da cama', c: L.green },
            { i: '⏱️', t: 'Timer Programável', s: 'Desliga sozinho durante a madrugada', c: L.blue },
            { i: '✨', t: 'Filtro + Ionizador', s: 'Ajuda a deixar o ar mais limpo e fresco', c: L.cyan },
            { i: '⚠️', t: 'Apenas Modo Frio', s: 'Não aquece no inverno (veja o #2 agora!)', c: L.amber },
          ].map((x) => (
            <div key={x.t} style={{ flex: 1, padding: 26, borderRadius: 24, background: L.cardSolid, border: `2.5px solid ${x.c}`, boxShadow: L.shadow }}>
              <div style={{ fontSize: 46 }}>{x.i}</div>
              <div style={{ fontSize: 25, fontWeight: 900, color: x.c, marginTop: 10 }}>{x.t}</div>
              <div style={{ fontSize: 19, fontWeight: 600, color: L.inkSub, marginTop: 6 }}>{x.s}</div>
            </div>
          ))}
        </div>
      </Beat>

      {/* ====================================================================
          CAP 05 (229.7s – 298.2s): #2 WAP 5 EM 1 9L + DUELO AO VIVO
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={229.7} endSec={255.0} enterFrom="right">
        <CoolerHeroBeat
          frame={frame}
          badge="#2 · MELHOR 5 EM 1 (QUENTE/FRIO)"
          title="WAP Clima Comfort 9L"
          price="R$ 688,42"
          sub="VERSÁTIL O ANO INTEIRO · APENAS +R$ 48 VS ELGIN"
          img="wap_clima_comfort.jpg"
          accent={L.amber}
          chips={['🔥 Quente (2.000 W) e Frio', '💧 Tanque 9 Litros', '🪶 Só 5,6 kg', '🎮 Controle + Timer']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={255.0} endSec={281.5} enterFrom="zoom">
        <div style={{ width: 1240, borderRadius: 28, background: L.cardSolid, overflow: 'hidden', boxShadow: L.shadowStrong, border: `3px solid ${L.blue}` }}>
          <div style={{ background: '#F1F5F9', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${L.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 24, height: 24, borderRadius: 6 }} />
              <span style={{ fontSize: 18, fontWeight: 900 }}>Comparadois · Duelo Ao Vivo</span>
            </div>
            <div style={{ background: L.white, padding: '5px 22px', borderRadius: 999, fontSize: 16, fontWeight: 800, color: L.inkSub, border: `1px solid ${L.border}` }}>
              🔒 comparadois.com.br/climatizador/elgin-fce75br-7-5l-vs-wap-clima-comfort-5-em-1-9l
            </div>
          </div>
          <div style={{ padding: '22px 34px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px', borderRadius: 20, background: L.blue, color: L.white, marginBottom: 16 }}>
              <div style={{ fontSize: 26, fontWeight: 900 }}>Elgin 7,5L · R$ 640,90</div>
              <div style={{ fontSize: 30, fontWeight: 900 }}>EMPATE 2 × 2</div>
              <div style={{ fontSize: 26, fontWeight: 900 }}>WAP 9L · R$ 688,42</div>
            </div>
            {[
              ['Reservatório', '7,5 Litros', '✓ 9 Litros', 'right'],
              ['Potência Elétrica', '✓ 60 W (muito econômico)', '2.000 W (no aquecedor)', 'left'],
              ['Função Aquecer', 'Não', '✓ Sim (Quente/Frio)', 'right'],
              ['Filtro / Ionizador', '✓ Sim', 'Não', 'left'],
              ['Controle + Timer + 3 Vel.', 'Sim', 'Sim', 'tie'],
            ].map(([label, a, b, win]) => (
              <div key={label} style={{ display: 'grid', gridTemplateColumns: '1fr 270px 1fr', gap: 14, alignItems: 'center', marginBottom: 10 }}>
                <div style={{ padding: '11px 16px', borderRadius: 14, background: win === 'left' ? L.greenSoft : '#F1F5F9', textAlign: 'center', fontSize: 20, fontWeight: 800, color: win === 'left' ? L.green : L.ink }}>{a}</div>
                <div style={{ textAlign: 'center', fontSize: 17, fontWeight: 800, color: L.inkSub }}>{label}</div>
                <div style={{ padding: '11px 16px', borderRadius: 14, background: win === 'right' ? L.amberSoft : '#F1F5F9', textAlign: 'center', fontSize: 20, fontWeight: 800, color: win === 'right' ? '#B45309' : L.ink }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={281.5} endSec={298.2} enterFrom="zoom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 2, marginBottom: 8 }}>NOTA DE CUSTO-BENEFÍCIO · COMPARADOIS</div>
        <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 28 }}>ELGIN 9,1 VS WAP 7,6</div>
        <div style={{ display: 'flex', gap: 36, width: 1200 }}>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `3px solid ${L.green}`, boxShadow: L.shadowStrong }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: L.green }}>🏆 NOTA 9,1 · -7% MAIS BARATO</div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 6 }}>Vai de Elgin FCE75BR</div>
            <div style={{ fontSize: 23, fontWeight: 600, color: L.inkSub, marginTop: 10 }}>
              Quer refrescar gastando só 60 W, com ionizador e menor preço.
            </div>
          </div>
          <div style={{ flex: 1, padding: 34, borderRadius: 28, background: L.cardSolid, border: `3px solid ${L.amber}`, boxShadow: L.shadowStrong }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: L.amber }}>🔥 NOTA 7,6 · QUENTE & FRIO</div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 6 }}>Vai de WAP 5 em 1</div>
            <div style={{ fontSize: 23, fontWeight: 600, color: L.inkSub, marginTop: 10 }}>
              Mora em região fria e quer 9 L + aquecedor pro ano inteiro.
            </div>
          </div>
        </div>
      </Beat>

      {/* ====================================================================
          CAP 06 (298.2s – 360.3s): #4 AGRATTO 60L VS #5 AMVOX 30L
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={298.2} endSec={332.0} enterFrom="bottom">
        <div style={{ padding: '8px 24px', borderRadius: 999, background: L.amberSoft, border: `2px solid ${L.amber}`, color: '#92400E', fontSize: 22, fontWeight: 900, marginBottom: 12 }}>
          🤯 SURPRESA DE PREÇO PARA SALAS GRANDES E COMÉRCIOS
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28, textAlign: 'center' }}>
          60 LITROS <span style={{ color: L.green }}>CUSTANDO MENOS</span> QUE 30 LITROS!
        </div>
        <div style={{ display: 'flex', gap: 36, width: 1220 }}>
          <div style={{ flex: 1, padding: 28, borderRadius: 28, background: L.cardSolid, border: `3px solid ${L.green}`, boxShadow: L.shadowStrong, display: 'flex', alignItems: 'center', gap: 22 }}>
            <Img src={staticFile('yt_melhores_climatizadores_2027/agratto_clin_60.jpg')} style={{ width: 170, height: 220, objectFit: 'contain' }} />
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: L.green }}>#4 · MELHOR CUSTO-BENEFÍCIO 60L</div>
              <div style={{ fontSize: 32, fontWeight: 900, marginTop: 4 }}>Agratto Clin 60 Pro</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: L.green, marginTop: 4 }}>R$ 727,09</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: L.inkSub, marginTop: 6 }}>60 L · 4.000 m³/h · 150 W</div>
            </div>
          </div>
          <div style={{ flex: 1, padding: 28, borderRadius: 28, background: L.cardSolid, border: `2.5px solid ${L.blue}`, boxShadow: L.shadow, display: 'flex', alignItems: 'center', gap: 22 }}>
            <Img src={staticFile('yt_melhores_climatizadores_2027/amvox_acl_030.jpg')} style={{ width: 170, height: 220, objectFit: 'contain' }} />
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: L.blue }}>#5 · INTERMEDIÁRIO 30L</div>
              <div style={{ fontSize: 32, fontWeight: 900, marginTop: 4 }}>Amvox ACL 030</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: L.blue, marginTop: 4 }}>R$ 850,90</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: L.inkSub, marginTop: 6 }}>30 L · 3.000 m³/h · Só 80 W</div>
            </div>
          </div>
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={332.0} endSec={360.3} enterFrom="left">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.blue, letterSpacing: 2, marginBottom: 8 }}>QUANDO CADA UM FAZ SENTIDO?</div>
        <div style={{ fontSize: 54, fontWeight: 900, marginBottom: 28 }}>AGRATTO 60L VS AMVOX 30L</div>
        <div style={{ display: 'flex', gap: 34, width: 1200 }}>
          <div style={{ flex: 1, padding: 32, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.green}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: L.green, marginBottom: 12 }}>✓ AGRATTO 60L (R$ 727)</div>
            <div style={{ fontSize: 23, fontWeight: 700, color: L.ink, lineHeight: 1.7 }}>
              • Autonomia pro turno inteiro (60 L)<br />• Vazão fortíssima: 4.000 m³/h<br />• R$ 123 mais barato!
            </div>
          </div>
          <div style={{ flex: 1, padding: 32, borderRadius: 26, background: L.cardSolid, border: `2.5px solid ${L.blue}`, boxShadow: L.shadow }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: L.blue, marginBottom: 12 }}>✓ AMVOX 30L (R$ 850)</div>
            <div style={{ fontSize: 23, fontWeight: 700, color: L.ink, lineHeight: 1.7 }}>
              • Mais compacto e leve (8,8 kg)<br />• Consome só 80 W (quase metade!)<br />• ⚠️ Nenhum dos 2 tem controle nem timer
            </div>
          </div>
        </div>
      </Beat>

      {/* ====================================================================
          CAP 07 (360.3s – 416.2s): #6 AMVOX ACL 130 (130L)
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={360.3} endSec={394.0} enterFrom="right">
        <CoolerHeroBeat
          frame={frame}
          badge="#6 · MÁXIMA VAZÃO COMERCIAL"
          title="Amvox ACL 130 (130L)"
          price="R$ 2.866,00"
          sub="GALPÕES, ACADEMIAS, IGREJAS, OFICINAS E SALÕES"
          img="amvox_acl_130.jpg"
          accent={L.purple}
          chips={['💧 Tanque 130 Litros', '🌪️ 7.500 m³/h de vazão', '⚡ Apenas 270 W', '🏢 Uso Comercial']}
        />
      </Beat>

      <Beat frame={frame} fps={fps} startSec={394.0} endSec={416.2} enterFrom="zoom">
        <div style={{ padding: 38, borderRadius: 30, background: L.cardSolid, border: `3px solid ${L.purple}`, boxShadow: L.shadowStrong, maxWidth: 1080, textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: L.purple, letterSpacing: 1.5, marginBottom: 12 }}>FERRAMENTA PROFISSIONAL</div>
          <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1.1, marginBottom: 18 }}>
            270 W PARA COBRIR ÁREAS GIGANTES! ⚡
          </div>
          <div style={{ fontSize: 25, fontWeight: 600, color: L.inkSub, lineHeight: 1.55 }}>
            Investimento mais alto (R$ 2.866), sem controle remoto nem timer e inviável para quartos comuns — mas imbatível na conta de luz em comércios e espaços abertos.
          </div>
        </div>
      </Beat>

      {/* ====================================================================
          CAP 08 (416.2s – 483.0s): MAPA POR AMBIENTE + CTA
         ==================================================================== */}
      <Beat frame={frame} fps={fps} startSec={416.2} endSec={466.5} enterFrom="zoom">
        <div style={{ fontSize: 22, fontWeight: 900, color: L.green, letterSpacing: 2, marginBottom: 6 }}>SALVA ESSE RESUMO RÁPIDO 📌</div>
        <div style={{ fontSize: 52, fontWeight: 900, marginBottom: 22 }}>QUAL CLIMATIZADOR ESCOLHER POR AMBIENTE?</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13, width: 1220 }}>
          {[
            { amb: 'QUARTO PEQ. / BARATO', mod: 'WAP Air Fresh 3L · R$ 597', note: 'Compacto e econômico (65 W)', c: L.blue, active: sec < 428.0 },
            { amb: 'QUARTO & SALA (#1)', mod: 'Elgin FCE75BR 7,5L · R$ 640', note: 'Nota 9,1 · 60 W · Controle, Timer e Ionizador', c: L.green, active: sec >= 428.0 && sec < 441.5 },
            { amb: 'QUENTE E FRIO', mod: 'WAP Clima Comfort 9L · R$ 688', note: '5 em 1 para verão e inverno (5,6 kg)', c: L.amber, active: sec >= 441.5 && sec < 449.5 },
            { amb: 'SALA GRANDE / LOJA', mod: 'Agratto 60L (R$ 727) ou Amvox 30L', note: '60L pela vazão ou 30L pelos 80 W leves', c: L.cyan, active: sec >= 449.5 && sec < 458.5 },
            { amb: 'ACADEMIA / GALPÃO', mod: 'Amvox ACL 130 · R$ 2.866', note: '130 L · 7.500 m³/h · Apenas 270 W', c: L.purple, active: sec >= 458.5 },
          ].map((row) => (
            <div
              key={row.amb}
              style={{
                display: 'grid',
                gridTemplateColumns: '280px 410px 1fr',
                alignItems: 'center',
                gap: 18,
                padding: '17px 24px',
                borderRadius: 20,
                background: row.active ? L.cardSolid : 'rgba(255,255,255,0.72)',
                border: `2.5px solid ${row.active ? row.c : L.border}`,
                boxShadow: row.active ? `0 12px 32px ${row.c}28` : 'none',
                transform: row.active ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 900, color: row.c }}>{row.amb}</div>
              <div style={{ fontSize: 23, fontWeight: 900, color: L.ink }}>{row.mod}</div>
              <div style={{ fontSize: 19, fontWeight: 600, color: L.inkSub }}>{row.note}</div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat frame={frame} fps={fps} startSec={466.5} endSec={484.0} enterFrom="zoom">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, textAlign: 'center', maxWidth: 1080 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '16px 34px', borderRadius: 26, background: L.cardSolid, border: `3px solid ${L.blue}`, boxShadow: L.shadowStrong }}>
            <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 64, height: 64, borderRadius: 14 }} />
            <span style={{ fontSize: 48, fontWeight: 900, color: L.blue }}>comparadois.com.br</span>
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.08 }}>
            COMPARE SEUS FAVORITOS <span style={{ color: L.green }}>LADO A LADO!</span>
          </div>
          <div style={{ fontSize: 27, fontWeight: 700, color: L.inkSub }}>
            🔗 Link do artigo completo na descrição · 💬 Para qual ambiente você procura climatizador?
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
