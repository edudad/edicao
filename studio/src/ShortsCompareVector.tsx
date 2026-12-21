import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { LIGHT, RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export interface WordItem {
  word: string;
  start: number;
  end: number;
}

export interface SpecRowItem {
  label: string;
  leftVal: string;
  rightVal: string;
  win: 'left' | 'right' | 'tie' | 'none';
}

export interface ShortsCompareVectorProps {
  category?: 'celular' | 'notebook' | 'carro';
  audioFile: string;
  words: WordItem[];
  urlLabel: string;
  hookEndFrame: number;
  sceneStartsSec: [number, number, number, number, number];
  scrollKeyframes: [number, number, number, number]; // frame triggers for sections 2,3,4,5
  sectionTitles?: {
    camBat?: string;
    screenDim?: string;
    scoreBox?: string;
    scoreSuffix?: string;
    priceHeader?: string;
    winnerEyebrow?: string;
    winnerUnit?: string;
  };
  hook: {
    title: string;
    leftShort: string;
    rightShort: string;
    leftPill: string;
    rightPill: string;
    priceDiffLabel: string;
    priceDiffValue: string;
    bottomTag: string;
  };
  left: {
    name: string;
    shortName: string;
    price: string;
    priceShort: string;
    imageFile: string;
    badge: string;
    meta: string;
    wins: number;
    score: string;
    isCheaper: boolean;
    isWinner: boolean;
  };
  right: {
    name: string;
    shortName: string;
    price: string;
    priceShort: string;
    imageFile: string;
    badge: string;
    meta: string;
    wins: number;
    score: string;
    isCheaper: boolean;
    isWinner: boolean;
  };
  totalSpecs: number;
  diffPercent: string;
  diffAmount: string;
  verdictTitle: string;
  verdictBullets: [string, string, string];
  sections: {
    perfRows: SpecRowItem[];
    camBatRows: SpecRowItem[];
    screenDimRows: SpecRowItem[];
  };
  brolls: {
    priceBarLeftPct: number;
    priceBarRightPct: number;
    chipTitle: string;
    chipSub: string;
    chipHeadline: string;
    chipCardLeft: { label: string; value: string; accent?: boolean };
    chipCardRight: { label: string; value: string; accent?: boolean };
    camCard: { eyebrow: string; value: string; sub: string };
    batCard: { eyebrow: string; value: string; sub: string };
    screenBadgeTop: string;
    screenBadgeBottom: string;
    screenEyebrow: string;
    screenHeadline: string;
    screenTags: [string, string, string];
    winnerScore: string;
    winnerHeadline: string;
    ctaQuestion: string;
  };
}

const SyncedCaptions: React.FC<{ words: WordItem[]; topPx: number }> = ({ words, topPx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const groups: WordItem[][] = [];
  for (let i = 0; i < words.length; i += 3) {
    groups.push(words.slice(i, i + 3));
  }

  const activeGroup = groups.find((grp) => {
    const first = grp[0];
    const last = grp[grp.length - 1];
    return t >= first.start - 0.05 && t <= last.end + 0.22;
  });

  if (!activeGroup) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: topPx,
        left: 44,
        right: 44,
        transform: 'translateY(-50%)',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 95,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: '#181b22',
          borderRadius: 24,
          padding: '15px 30px',
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 16px',
          boxShadow: '0 14px 36px rgba(11, 74, 148, 0.28)',
          border: '2px solid rgba(255,255,255,0.16)',
          maxWidth: '94%',
        }}
      >
        {activeGroup.map((w, idx) => {
          const isCurrent = t >= w.start - 0.04 && t <= w.end + 0.06;
          return (
            <span
              key={idx}
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: isCurrent ? '#4da3ff' : '#ffffff',
                transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                display: 'inline-block',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const ShortsCompareVector: React.FC<ShortsCompareVectorProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const { hookEndFrame, sceneStartsSec, scrollKeyframes } = props;
  const TRANS_DUR = 14;

  const splitProgress = interpolate(frame, [hookEndFrame, hookEndFrame + TRANS_DUR], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const hookOverlayOpacity = interpolate(splitProgress, [0, 0.75], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const captionTopPx = interpolate(splitProgress, [0, 1], [1480, 1240]);

  // Smooth clamped scroll inside Comparadois comparison page (guaranteed zero blank void!)
  const [f1, f2, f3, f4] = scrollKeyframes;
  const scrollY = interpolate(
    frame,
    [0, f1, f1 + 30, f2, f2 + 30, f3, f3 + 30, f4, f4 + 30, durationInFrames],
    [0, 0, 420, 420, 860, 860, 1220, 1220, 1520, 1520],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Hook animations
  const cardIn = spring({ frame, fps, config: { damping: 15, stiffness: 130 } });
  const pricePop = spring({ frame: Math.max(0, frame - 36), fps, config: { damping: 12, stiffness: 150 } });
  const tagPop = spring({ frame: Math.max(0, frame - 100), fps, config: { damping: 14, stiffness: 140 } });
  const floatA = Math.sin(frame / 14) * 10;
  const floatB = Math.sin(frame / 14 + Math.PI) * 10;
  const waveOffset = (frame * 5) % 120;

  // Contextual vector B-roll scene selection
  const scene =
    t < sceneStartsSec[1]
      ? 0
      : t < sceneStartsSec[2]
        ? 1
        : t < sceneStartsSec[3]
          ? 2
          : t < sceneStartsSec[4]
            ? 3
            : 4;
  const localT = Math.max(0, t - sceneStartsSec[scene]);
  const brollFade = interpolate(localT, [0, 0.25], [0, 1], { extrapolateRight: 'clamp' });

  const leftPct = Math.round((props.left.wins / props.totalSpecs) * 100);
  const rightPct = 100 - leftPct;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1117', fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile(props.audioFile)} />

      {/* 65/35 MAIN LAYOUT */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '38px 24px 38px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {/* TOP 65%: COMPARADOIS SITE */}
        <div
          style={{
            height: 1190,
            borderRadius: 34,
            overflow: 'hidden',
            backgroundColor: LIGHT.bg,
            border: '2px solid rgba(255,255,255,0.14)',
            position: 'relative',
            boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
          }}
        >
          {/* Browser Bar */}
          <div
            style={{
              height: 92,
              backgroundColor: '#ffffff',
              borderBottom: `2px solid ${LIGHT.line}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 24px',
              position: 'relative',
              zIndex: 40,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: '#181b22',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                vs
              </div>
              <span style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink }}>Comparadois</span>
            </div>
            <div
              style={{
                backgroundColor: LIGHT.surface2,
                border: `1.5px solid ${LIGHT.line}`,
                borderRadius: RADIUS.pill,
                padding: '8px 16px',
                fontSize: 16,
                fontWeight: 600,
                color: LIGHT.muted,
                maxWidth: 680,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              🔒 {props.urlLabel}
            </div>
          </div>

          {/* Scrollable Content */}
          <div style={{ position: 'relative', height: 'calc(100% - 92px)', overflow: 'hidden' }}>
            <div style={{ transform: `translateY(${-scrollY}px)` }}>
              {/* SECTION 1: HERO PRICE CARDS */}
              <div style={{ backgroundColor: LIGHT.heroBg, padding: '24px 26px 28px 26px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                  {[props.left, props.right].map((p, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: 26,
                        padding: '20px 18px',
                        textAlign: 'center',
                        border: p.isCheaper ? `3px solid ${LIGHT.win}` : '2px solid transparent',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-block',
                          backgroundColor: p.isCheaper ? LIGHT.winSoft : LIGHT.surface2,
                          color: p.isCheaper ? LIGHT.winInk : LIGHT.ink2,
                          padding: '5px 14px',
                          borderRadius: RADIUS.pill,
                          fontSize: 16,
                          fontWeight: 800,
                          marginBottom: 10,
                        }}
                      >
                        {p.badge}
                      </div>
                      <div style={{ height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                        <Img src={staticFile(p.imageFile)} style={{ height: '100%', objectFit: 'contain' }} />
                      </div>
                      <div style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink }}>{p.shortName}</div>
                      <div style={{ fontSize: 32, fontWeight: 800, color: p.isCheaper ? LIGHT.primary : LIGHT.ink, margin: '4px 0' }}>
                        {p.price}
                      </div>
                      <div style={{ fontSize: 17, color: LIGHT.muted, fontWeight: 600 }}>{p.meta}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 2: PLACAR + DESEMPENHO */}
              <div style={{ padding: '22px 26px 14px 26px', backgroundColor: LIGHT.bg }}>
                <div style={{ backgroundColor: '#ffffff', borderRadius: 26, border: `2px solid ${LIGHT.line}`, padding: '22px' }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.ink, marginBottom: 14 }}>
                    Placar de atributos ({props.totalSpecs} comparados)
                  </div>
                  <div style={{ display: 'flex', height: 22, borderRadius: 11, overflow: 'hidden', marginBottom: 18 }}>
                    <div style={{ width: `${leftPct}%`, backgroundColor: LIGHT.primary }} />
                    <div style={{ width: `${rightPct}%`, backgroundColor: '#ff7a1a' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18, fontSize: 20, fontWeight: 800 }}>
                    <span style={{ color: LIGHT.primary }}>
                      {props.left.shortName}: {props.left.wins} vitórias ({leftPct}%)
                    </span>
                    <span style={{ color: '#ea580c' }}>
                      {props.right.shortName}: {props.right.wins} vitórias ({rightPct}%)
                    </span>
                  </div>
                  {props.sections.perfRows.map((row, idx) => (
                    <div key={idx} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: LIGHT.muted, marginBottom: 4 }}>{row.label}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div
                          style={{
                            padding: '11px 12px',
                            borderRadius: 14,
                            backgroundColor: row.win === 'left' ? LIGHT.winSoft : LIGHT.surface2,
                            border: `2px solid ${row.win === 'left' ? LIGHT.win : LIGHT.line}`,
                            fontSize: 20,
                            fontWeight: row.win === 'left' ? 800 : 700,
                            textAlign: 'center',
                            color: row.win === 'left' ? LIGHT.winInk : LIGHT.ink,
                          }}
                        >
                          {row.win === 'left' ? `✓ ${row.leftVal}` : row.leftVal}
                        </div>
                        <div
                          style={{
                            padding: '11px 12px',
                            borderRadius: 14,
                            backgroundColor: row.win === 'right' ? LIGHT.winSoft : LIGHT.surface2,
                            border: `2px solid ${row.win === 'right' ? LIGHT.win : LIGHT.line}`,
                            fontSize: 20,
                            fontWeight: row.win === 'right' ? 800 : 700,
                            textAlign: 'center',
                            color: row.win === 'right' ? LIGHT.winInk : LIGHT.ink,
                          }}
                        >
                          {row.win === 'right' ? `✓ ${row.rightVal}` : row.rightVal}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 3: CÂMERAS & BATERIA */}
              <div style={{ padding: '10px 26px 14px 26px', backgroundColor: LIGHT.bg }}>
                <div style={{ backgroundColor: '#ffffff', borderRadius: 26, border: `2px solid ${LIGHT.line}`, padding: '22px' }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.ink, marginBottom: 14 }}>
                    {props.sectionTitles?.camBat || (props.category === 'notebook' ? 'Memória, SSD & Bateria' : props.category === 'carro' ? 'Motor & Desempenho' : 'Câmeras & Bateria')}
                  </div>
                  {props.sections.camBatRows.map((row, idx) => (
                    <div key={idx} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: LIGHT.muted, marginBottom: 4 }}>{row.label}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div
                          style={{
                            padding: '11px 12px',
                            borderRadius: 14,
                            backgroundColor: row.win === 'left' ? LIGHT.winSoft : LIGHT.surface2,
                            border: `2px solid ${row.win === 'left' ? LIGHT.win : LIGHT.line}`,
                            fontSize: 20,
                            fontWeight: row.win === 'left' ? 800 : 700,
                            textAlign: 'center',
                            color: row.win === 'left' ? LIGHT.winInk : LIGHT.ink,
                          }}
                        >
                          {row.win === 'left' ? `✓ ${row.leftVal}` : row.leftVal}
                        </div>
                        <div
                          style={{
                            padding: '11px 12px',
                            borderRadius: 14,
                            backgroundColor: row.win === 'right' ? LIGHT.winSoft : LIGHT.surface2,
                            border: `2px solid ${row.win === 'right' ? LIGHT.win : LIGHT.line}`,
                            fontSize: 20,
                            fontWeight: row.win === 'right' ? 800 : 700,
                            textAlign: 'center',
                            color: row.win === 'right' ? LIGHT.winInk : LIGHT.ink,
                          }}
                        >
                          {row.win === 'right' ? `✓ ${row.rightVal}` : row.rightVal}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 4: TELA & DIMENSÕES */}
              <div style={{ padding: '10px 26px 14px 26px', backgroundColor: LIGHT.bg }}>
                <div style={{ backgroundColor: '#ffffff', borderRadius: 26, border: `2px solid ${LIGHT.line}`, padding: '22px' }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.ink, marginBottom: 14 }}>
                    {props.sectionTitles?.screenDim || (props.category === 'carro' ? 'Espaço & Segurança' : 'Tela, Conectividade & Peso')}
                  </div>
                  {props.sections.screenDimRows.map((row, idx) => (
                    <div key={idx} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: LIGHT.muted, marginBottom: 4 }}>{row.label}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div
                          style={{
                            padding: '11px 12px',
                            borderRadius: 14,
                            backgroundColor: row.win === 'left' ? LIGHT.winSoft : row.win === 'tie' ? LIGHT.primarySoft : LIGHT.surface2,
                            border: `2px solid ${row.win === 'left' ? LIGHT.win : row.win === 'tie' ? LIGHT.primary : LIGHT.line}`,
                            fontSize: 19,
                            fontWeight: row.win === 'left' || row.win === 'tie' ? 800 : 700,
                            textAlign: 'center',
                            color: row.win === 'left' ? LIGHT.winInk : row.win === 'tie' ? LIGHT.primary : LIGHT.ink,
                          }}
                        >
                          {row.win === 'left' ? `✓ ${row.leftVal}` : row.leftVal}
                        </div>
                        <div
                          style={{
                            padding: '11px 12px',
                            borderRadius: 14,
                            backgroundColor: row.win === 'right' ? LIGHT.winSoft : row.win === 'tie' ? LIGHT.primarySoft : LIGHT.surface2,
                            border: `2px solid ${row.win === 'right' ? LIGHT.win : row.win === 'tie' ? LIGHT.primary : LIGHT.line}`,
                            fontSize: 19,
                            fontWeight: row.win === 'right' || row.win === 'tie' ? 800 : 700,
                            textAlign: 'center',
                            color: row.win === 'right' ? LIGHT.winInk : row.win === 'tie' ? LIGHT.primary : LIGHT.ink,
                          }}
                        >
                          {row.win === 'right' ? `✓ ${row.rightVal}` : row.rightVal}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 5: CUSTO-BENEFÍCIO & VEREDITO */}
              <div style={{ padding: '14px 26px 140px 26px', backgroundColor: LIGHT.sectionCompareBg }}>
                <div style={{ backgroundColor: '#ffffff', borderRadius: 26, border: `2.5px solid ${LIGHT.primary}`, padding: '24px', marginBottom: 18 }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.ink, marginBottom: 14 }}>
                    {props.sectionTitles?.scoreBox || 'Nota de Custo-benefício'}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    {[props.left, props.right].map((p, idx) => (
                      <div
                        key={idx}
                        style={{
                          backgroundColor: p.isWinner ? LIGHT.primarySoft : LIGHT.surface2,
                          border: `${p.isWinner ? 3 : 2}px solid ${p.isWinner ? LIGHT.primary : LIGHT.line}`,
                          borderRadius: 20,
                          padding: '18px 14px',
                          textAlign: 'center',
                        }}
                      >
                        <div style={{ fontSize: 22, fontWeight: 800, color: LIGHT.ink, marginBottom: 4 }}>{p.shortName}</div>
                        <div style={{ fontSize: 52, fontWeight: 800, color: p.isWinner ? LIGHT.primary : LIGHT.ink, lineHeight: 1 }}>
                          {p.score}
                          <span style={{ fontSize: 24, color: LIGHT.muted }}>{props.sectionTitles?.scoreSuffix ?? '/10'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ backgroundColor: '#ffffff', borderRadius: 26, border: `2.5px solid ${LIGHT.win}`, padding: '24px' }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: LIGHT.winInk, marginBottom: 4 }}>
                    Qual escolher?
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.15, marginBottom: 12 }}>
                    {props.verdictTitle}
                  </div>
                  <div style={{ fontSize: 22, color: LIGHT.ink2, lineHeight: 1.45, fontWeight: 600 }}>
                    • {props.verdictBullets[0]}
                    <br />• {props.verdictBullets[1]}
                    <br />• {props.verdictBullets[2]}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM 35%: CLEAN VECTOR B-ROLLS (SOLID BRAND COLORS, ZERO RASTER BG) */}
        <div
          style={{
            height: 634,
            borderRadius: 34,
            overflow: 'hidden',
            backgroundColor: LIGHT.bg,
            border: '2px solid rgba(255,255,255,0.14)',
            position: 'relative',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
          }}
        >
          {/* SCENE 0: CLEAN VECTOR PRICE BARS */}
          {scene === 0 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: brollFade,
                backgroundColor: '#edf3fc',
                padding: '54px 44px 34px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 34,
              }}
            >
              <svg width="210" height="210" viewBox="0 0 210 210" style={{ flexShrink: 0 }}>
                <rect x="10" y="10" width="190" height="190" rx="44" fill="#ffffff" stroke="#d9e4f5" strokeWidth="4" />
                <rect x="44" y="64" width="122" height="86" rx="20" fill="#0071e3" />
                <rect x="116" y="92" width="56" height="30" rx="15" fill="#0b4a94" />
                <circle cx="132" cy="107" r="7" fill="#ffffff" />
                <circle cx="86" cy="54" r="24" fill="#1d9b4a" />
                <text x="86" y="63" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif">
                  $
                </text>
              </svg>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 22, fontWeight: 800, color: LIGHT.primary, letterSpacing: '0.04em' }}>
                    {props.sectionTitles?.priceHeader || 'COMPARATIVO DE PREÇO'}
                  </span>
                  <span
                    style={{
                      backgroundColor: LIGHT.win,
                      color: '#ffffff',
                      padding: '6px 16px',
                      borderRadius: RADIUS.pill,
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    - {props.diffAmount} ({props.diffPercent})
                  </span>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink }}>{props.left.shortName}</span>
                    <span style={{ fontSize: 26, fontWeight: 800, color: props.left.isCheaper ? LIGHT.primary : '#ea580c' }}>
                      {props.left.priceShort}
                    </span>
                  </div>
                  <div style={{ height: 26, borderRadius: 13, backgroundColor: props.left.isCheaper ? '#dbe7f9' : '#fde8d7', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${interpolate(localT, [0.2, 1.4], [10, props.brolls.priceBarLeftPct], { extrapolateRight: 'clamp' })}%`,
                        backgroundColor: props.left.isCheaper ? LIGHT.primary : '#ff7a1a',
                        borderRadius: 13,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink }}>{props.right.shortName}</span>
                    <span style={{ fontSize: 26, fontWeight: 800, color: props.right.isCheaper ? LIGHT.primary : '#ea580c' }}>
                      {props.right.priceShort}
                    </span>
                  </div>
                  <div style={{ height: 26, borderRadius: 13, backgroundColor: props.right.isCheaper ? '#dbe7f9' : '#fde8d7', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${interpolate(localT, [0.4, 1.8], [10, props.brolls.priceBarRightPct], { extrapolateRight: 'clamp' })}%`,
                        backgroundColor: props.right.isCheaper ? LIGHT.primary : '#ff7a1a',
                        borderRadius: 13,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCENE 1: CLEAN VECTOR CHIP */}
          {scene === 1 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: brollFade,
                backgroundColor: LIGHT.heroBg,
                padding: '54px 44px 34px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 34,
              }}
            >
              <svg width="210" height="210" viewBox="0 0 210 210" style={{ flexShrink: 0 }}>
                {[46, 76, 105, 134, 164].map((pos, idx) => (
                  <g key={idx}>
                    <rect x={pos - 4} y="14" width="8" height="24" rx="4" fill="#4da3ff" />
                    <rect x={pos - 4} y="172" width="8" height="24" rx="4" fill="#4da3ff" />
                    <rect x="14" y={pos - 4} width="24" height="8" rx="4" fill="#4da3ff" />
                    <rect x="172" y={pos - 4} width="24" height="8" rx="4" fill="#4da3ff" />
                  </g>
                ))}
                <rect x="38" y="38" width="134" height="134" rx="28" fill="#ffffff" />
                <rect x="52" y="52" width="106" height="106" rx="20" fill="#0071e3" />
                <text x="105" y="102" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="800" fontFamily="Inter, sans-serif">
                  {props.brolls.chipTitle}
                </text>
                <text x="105" y="132" textAnchor="middle" fill="#bfdbfe" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif">
                  {props.brolls.chipSub}
                </text>
              </svg>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ color: '#93c5fd', fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
                  PLACAR TÉCNICO · {props.left.wins} vs {props.right.wins}
                </div>
                <div style={{ color: '#ffffff', fontSize: 38, fontWeight: 800, lineHeight: 1.08 }}>
                  {props.brolls.chipHeadline}
                </div>
                <div style={{ display: 'flex', gap: 14, marginTop: 4 }}>
                  {[props.brolls.chipCardLeft, props.brolls.chipCardRight].map((c, idx) => (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        backgroundColor: c.accent ? '#0071e3' : '#ffffff',
                        border: c.accent ? '2px solid #ffffff' : 'none',
                        borderRadius: 18,
                        padding: '14px 18px',
                      }}
                    >
                      <div style={{ color: c.accent ? '#dbeafe' : LIGHT.muted, fontSize: 18, fontWeight: 700 }}>{c.label}</div>
                      <div style={{ color: c.accent ? '#ffffff' : LIGHT.ink, fontSize: 26, fontWeight: 800 }}>{c.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SCENE 2: CLEAN VECTOR CAMERA + BATTERY */}
          {scene === 2 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: brollFade,
                backgroundColor: LIGHT.bg,
                padding: '54px 44px 34px 44px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 24,
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 28,
                  border: `2.5px solid ${LIGHT.line}`,
                  padding: '22px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  height: '100%',
                }}
              >
                <svg width="124" height="124" viewBox="0 0 124 124" style={{ flexShrink: 0 }}>
                  {props.category === 'notebook' ? (
                    <>
                      <rect x="6" y="16" width="112" height="92" rx="22" fill="#181b22" />
                      <rect x="18" y="28" width="88" height="44" rx="12" fill="#0071e3" />
                      <text x="62" y="57" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
                        SSD
                      </text>
                      {[26, 44, 62, 80, 98].map((xPos, i) => (
                        <rect key={i} x={xPos - 4} y="82" width="8" height="14" rx="3" fill="#ff7a1a" />
                      ))}
                    </>
                  ) : props.category === 'carro' ? (
                    <>
                      <rect x="6" y="6" width="112" height="112" rx="28" fill="#181b22" />
                      <circle cx="62" cy="62" r="38" fill="none" stroke="#ff7a1a" strokeWidth="10" strokeDasharray="170 70" strokeLinecap="round" transform="rotate(145 62 62)" />
                      <line x1="62" y1="62" x2="88" y2="42" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
                      <circle cx="62" cy="62" r="9" fill="#0071e3" />
                    </>
                  ) : (
                    <>
                      <rect x="6" y="6" width="112" height="112" rx="28" fill="#181b22" />
                      <circle cx="42" cy="40" r="20" fill="#0071e3" stroke="#ffffff" strokeWidth="4" />
                      <circle cx="42" cy="84" r="20" fill="#0071e3" stroke="#ffffff" strokeWidth="4" />
                      <circle cx="84" cy="62" r="20" fill="#ff7a1a" stroke="#ffffff" strokeWidth="4" />
                    </>
                  )}
                </svg>
                <div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: LIGHT.primary }}>{props.brolls.camCard.eyebrow}</div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.1 }}>
                    {props.brolls.camCard.value}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 600, color: LIGHT.muted, marginTop: 4 }}>
                    {props.brolls.camCard.sub}
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 28,
                  border: `2.5px solid ${LIGHT.win}`,
                  padding: '22px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  height: '100%',
                }}
              >
                <svg width="110" height="124" viewBox="0 0 110 124" style={{ flexShrink: 0 }}>
                  <rect x="34" y="6" width="42" height="12" rx="5" fill="#181b22" />
                  <rect x="16" y="18" width="78" height="98" rx="18" fill="#eaf8ef" stroke="#181b22" strokeWidth="6" />
                  <rect
                    x="25"
                    y={106 - interpolate(localT, [0.1, 2.2], [20, 78], { extrapolateRight: 'clamp' })}
                    width="60"
                    height={interpolate(localT, [0.1, 2.2], [20, 78], { extrapolateRight: 'clamp' })}
                    rx="10"
                    fill="#1d9b4a"
                  />
                </svg>
                <div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: LIGHT.winInk }}>{props.brolls.batCard.eyebrow}</div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.1 }}>
                    {props.brolls.batCard.value}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 600, color: LIGHT.muted, marginTop: 4 }}>
                    {props.brolls.batCard.sub}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCENE 3: CLEAN VECTOR DISPLAY + HIGHLIGHTS */}
          {scene === 3 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: brollFade,
                backgroundColor: '#edf3fc',
                padding: '54px 44px 34px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 30,
              }}
            >
              <svg width="200" height="200" viewBox="0 0 200 200" style={{ flexShrink: 0 }}>
                <rect x="14" y="14" width="172" height="172" rx="40" fill="#0071e3" />
                <rect x="46" y="34" width="108" height="132" rx="22" fill="#ffffff" />
                <text x="100" y="96" textAnchor="middle" fill="#0071e3" fontSize="32" fontWeight="800" fontFamily="Inter, sans-serif">
                  {props.brolls.screenBadgeTop}
                </text>
                <rect x="56" y="114" width="88" height="28" rx="14" fill="#1d9b4a" />
                <text x="100" y="134" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily="Inter, sans-serif">
                  {props.brolls.screenBadgeBottom}
                </text>
              </svg>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ color: LIGHT.primary, fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
                  {props.brolls.screenEyebrow}
                </div>
                <div style={{ color: LIGHT.ink, fontSize: 36, fontWeight: 800, lineHeight: 1.08 }}>
                  {props.brolls.screenHeadline}
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {props.brolls.screenTags.map((tag, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: idx === 2 ? LIGHT.win : '#ffffff',
                        color: idx === 2 ? '#ffffff' : LIGHT.ink,
                        border: `2px solid ${idx === 2 ? LIGHT.win : LIGHT.line}`,
                        borderRadius: 16,
                        padding: '10px 14px',
                        fontSize: 20,
                        fontWeight: 800,
                      }}
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SCENE 4: CLEAN VECTOR COST-BENEFIT WINNER + CTA QUESTION */}
          {scene === 4 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: brollFade,
                backgroundColor: LIGHT.heroBg,
                padding: '54px 44px 34px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 30,
              }}
            >
              <svg width="200" height="200" viewBox="0 0 200 200" style={{ flexShrink: 0 }}>
                <circle cx="100" cy="100" r="88" fill="#1d9b4a" />
                <circle cx="100" cy="100" r="72" fill="#ffffff" />
                <text x="100" y="96" textAnchor="middle" fill="#1d9b4a" fontSize="46" fontWeight="800" fontFamily="Inter, sans-serif">
                  {props.brolls.winnerScore}
                </text>
                <text x="100" y="130" textAnchor="middle" fill="#5e6573" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif">
                  {props.sectionTitles?.winnerUnit || 'de 10'}
                </text>
              </svg>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ color: '#86efac', fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
                  {props.sectionTitles?.winnerEyebrow || 'CAMPEÃO EM CUSTO-BENEFÍCIO'}
                </div>
                <div style={{ color: '#ffffff', fontSize: 36, fontWeight: 800, lineHeight: 1.08 }}>
                  {props.brolls.winnerHeadline}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignSelf: 'flex-start',
                    backgroundColor: '#ffffff',
                    color: LIGHT.ink,
                    borderRadius: RADIUS.pill,
                    padding: '12px 24px',
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  {props.brolls.ctaQuestion}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 100% FULL-SCREEN CLEAN VECTOR HOOK OVERLAY */}
      {hookOverlayOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: hookOverlayOpacity,
            zIndex: 60,
            backgroundColor: LIGHT.heroBg,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '290px 52px 430px 52px',
            overflow: 'hidden',
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <circle cx="160" cy="300" r="220" fill="#0071e3" opacity="0.22" />
            <circle cx="940" cy="1620" r="280" fill="#0071e3" opacity="0.24" />
            <rect x="60" y="140" width="960" height="1640" rx="56" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="3" />
          </svg>

          <div
            style={{
              position: 'relative',
              zIndex: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: '#ffffff',
              padding: '12px 26px',
              borderRadius: RADIUS.pill,
              marginBottom: 34,
              boxShadow: '0 12px 30px rgba(0,0,0,0.18)',
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                backgroundColor: '#181b22',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              vs
            </div>
            <span style={{ fontSize: 28, fontWeight: 800, color: LIGHT.ink }}>Comparadois</span>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 10,
              width: '100%',
              backgroundColor: '#ffffff',
              borderRadius: 42,
              padding: '44px 40px',
              boxShadow: '0 30px 70px rgba(7, 26, 54, 0.35)',
              transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 28,
            }}
          >
            <div
              style={{
                fontSize: 44,
                fontWeight: 800,
                color: LIGHT.ink,
                textAlign: 'center',
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
              }}
            >
              {props.hook.title}
            </div>

            <svg width="860" height="360" viewBox="0 0 860 360">
              <rect x="0" y="0" width="860" height="360" rx="30" fill="#edf3fc" />
              {props.category === 'carro' ? (
                <>
                  {/* Left Clean Vector Electric Car */}
                  <g transform={`translate(46, ${78 + floatA})`}>
                    <rect x="0" y="0" width="286" height="204" rx="28" fill="#0071e3" />
                    <rect x="20" y="18" width="246" height="36" rx="18" fill="#1d9b4a" />
                    <text x="143" y="42" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800" fontFamily="Inter, sans-serif">
                      ⚡ {props.hook.leftShort}
                    </text>
                    {/* Minimalist Flat Car Silhouette */}
                    <path d="M 52 126 L 76 86 Q 82 78 96 78 L 188 78 Q 202 78 210 88 L 234 126 Z" fill="#ffffff" />
                    <rect x="34" y="114" width="218" height="36" rx="16" fill="#ffffff" />
                    <rect x="86" y="88" width="52" height="24" rx="6" fill="#93c5fd" />
                    <rect x="146" y="88" width="52" height="24" rx="6" fill="#93c5fd" />
                    <circle cx="84" cy="150" r="18" fill="#181b22" />
                    <circle cx="84" cy="150" r="7" fill="#ffffff" />
                    <circle cx="202" cy="150" r="18" fill="#181b22" />
                    <circle cx="202" cy="150" r="7" fill="#ffffff" />
                    <rect x="48" y="170" width="190" height="26" rx="13" fill="#0b4a94" />
                    <text x="143" y="189" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.leftPill}
                    </text>
                  </g>

                  {/* Center VS */}
                  <g transform="translate(430, 180)">
                    <circle cx="0" cy="0" r="48" fill="#181b22" />
                    <text x="0" y="13" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800" fontFamily="Inter, sans-serif">
                      VS
                    </text>
                    <line x1="-96" y1="0" x2="-54" y2="0" stroke="#1d9b4a" strokeWidth="6" strokeDasharray="10 8" strokeDashoffset={-waveOffset} strokeLinecap="round" />
                    <line x1="54" y1="0" x2="96" y2="0" stroke="#ff7a1a" strokeWidth="6" strokeDasharray="10 8" strokeDashoffset={waveOffset} strokeLinecap="round" />
                  </g>

                  {/* Right Clean Vector Combustion SUV */}
                  <g transform={`translate(528, ${78 + floatB})`}>
                    <rect x="0" y="0" width="286" height="204" rx="28" fill="#0b4a94" />
                    <rect x="20" y="18" width="246" height="36" rx="18" fill="#ff7a1a" />
                    <text x="143" y="42" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800" fontFamily="Inter, sans-serif">
                      ⛽ {props.hook.rightShort}
                    </text>
                    {/* Minimalist Flat SUV Silhouette */}
                    <path d="M 46 126 L 68 82 Q 74 74 90 74 L 198 74 Q 212 74 220 86 L 240 126 Z" fill="#ffffff" />
                    <rect x="32" y="112" width="222" height="38" rx="14" fill="#ffffff" />
                    <rect x="82" y="84" width="54" height="24" rx="6" fill="#fed7aa" />
                    <rect x="144" y="84" width="56" height="24" rx="6" fill="#fed7aa" />
                    <circle cx="84" cy="150" r="19" fill="#181b22" />
                    <circle cx="84" cy="150" r="7" fill="#ffffff" />
                    <circle cx="202" cy="150" r="19" fill="#181b22" />
                    <circle cx="202" cy="150" r="7" fill="#ffffff" />
                    <rect x="48" y="170" width="190" height="26" rx="13" fill="#181b22" />
                    <text x="143" y="189" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.rightPill}
                    </text>
                  </g>
                </>
              ) : props.category === 'notebook' ? (
                <>
                  {/* Left Clean Vector Laptop */}
                  <g transform={`translate(56, ${78 + floatA})`}>
                    <rect x="18" y="0" width="236" height="158" rx="18" fill="#181b22" />
                    <rect x="28" y="10" width="216" height="138" rx="11" fill="#0b4a94" />
                    <rect x="46" y="32" width="116" height="14" rx="7" fill="#93c5fd" />
                    <rect x="46" y="58" width="180" height="46" rx="12" fill="#ffffff" opacity="0.18" />
                    <text x="136" y="90" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.leftPill}
                    </text>
                    <rect x="52" y="114" width="168" height="24" rx="12" fill="#ff7a1a" />
                    <text x="136" y="131" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.leftShort}
                    </text>
                    {/* Laptop Base */}
                    <path d="M 0 162 L 272 162 L 260 184 L 12 184 Z" fill="#334155" />
                    <rect x="108" y="166" width="56" height="6" rx="3" fill="#94a3b8" />
                  </g>

                  {/* Center VS */}
                  <g transform="translate(430, 174)">
                    <circle cx="0" cy="0" r="46" fill="#181b22" />
                    <text x="0" y="13" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800" fontFamily="Inter, sans-serif">
                      VS
                    </text>
                    <line x1="-96" y1="0" x2="-52" y2="0" stroke="#ff7a1a" strokeWidth="6" strokeDasharray="10 8" strokeDashoffset={-waveOffset} strokeLinecap="round" />
                    <line x1="52" y1="0" x2="96" y2="0" stroke="#0071e3" strokeWidth="6" strokeDasharray="10 8" strokeDashoffset={waveOffset} strokeLinecap="round" />
                  </g>

                  {/* Right Clean Vector Laptop */}
                  <g transform={`translate(532, ${78 + floatB})`}>
                    <rect x="18" y="0" width="236" height="158" rx="18" fill="#181b22" />
                    <rect x="28" y="10" width="216" height="138" rx="11" fill="#0071e3" />
                    <rect x="46" y="32" width="116" height="14" rx="7" fill="#bfdbfe" />
                    <rect x="46" y="58" width="180" height="46" rx="12" fill="#ffffff" opacity="0.2" />
                    <text x="136" y="90" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.rightPill}
                    </text>
                    <rect x="52" y="114" width="168" height="24" rx="12" fill="#1d9b4a" />
                    <text x="136" y="131" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.rightShort}
                    </text>
                    {/* Laptop Base */}
                    <path d="M 0 162 L 272 162 L 260 184 L 12 184 Z" fill="#334155" />
                    <rect x="108" y="166" width="56" height="6" rx="3" fill="#94a3b8" />
                  </g>
                </>
              ) : (
                <>
                  <g transform={`translate(110, ${38 + floatA})`}>
                    <rect x="0" y="0" width="170" height="284" rx="32" fill="#181b22" />
                    <rect x="10" y="10" width="150" height="264" rx="24" fill="#0b4a94" />
                    <rect x="56" y="22" width="58" height="14" rx="7" fill="#181b22" />
                    <circle cx="52" cy="86" r="14" fill="#ffffff" opacity="0.92" />
                    <circle cx="88" cy="86" r="14" fill="#ffffff" opacity="0.92" />
                    <circle cx="124" cy="86" r="14" fill="#ff7a1a" />
                    <rect x="28" y="122" width="114" height="16" rx="8" fill="#93c5fd" />
                    <rect x="24" y="152" width="122" height="58" rx="16" fill="#ffffff" opacity="0.18" />
                    <text x="85" y="190" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.leftPill}
                    </text>
                    <rect x="18" y="230" width="134" height="30" rx="15" fill="#ff7a1a" />
                    <text x="85" y="251" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.leftShort}
                    </text>
                  </g>

                  <g transform="translate(430, 180)">
                    <circle cx="0" cy="0" r="54" fill="#181b22" />
                    <text x="0" y="14" textAnchor="middle" fill="#ffffff" fontSize="38" fontWeight="800" fontFamily="Inter, sans-serif">
                      VS
                    </text>
                    <line x1="-145" y1="0" x2="-62" y2="0" stroke="#ff7a1a" strokeWidth="6" strokeDasharray="12 10" strokeDashoffset={-waveOffset} strokeLinecap="round" />
                    <line x1="62" y1="0" x2="145" y2="0" stroke="#0071e3" strokeWidth="6" strokeDasharray="12 10" strokeDashoffset={waveOffset} strokeLinecap="round" />
                  </g>

                  <g transform={`translate(580, ${38 + floatB})`}>
                    <rect x="0" y="0" width="170" height="284" rx="32" fill="#181b22" />
                    <rect x="10" y="10" width="150" height="264" rx="24" fill="#0071e3" />
                    <circle cx="85" cy="28" r="7" fill="#181b22" />
                    <rect x="28" y="88" width="114" height="20" rx="10" fill="#ffffff" opacity="0.95" />
                    <rect x="28" y="122" width="86" height="16" rx="8" fill="#bfdbfe" />
                    <rect x="24" y="152" width="122" height="58" rx="16" fill="#ffffff" opacity="0.2" />
                    <text x="85" y="190" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.rightPill}
                    </text>
                    <rect x="18" y="230" width="134" height="30" rx="15" fill="#1d9b4a" />
                    <text x="85" y="251" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">
                      {props.hook.rightShort}
                    </text>
                  </g>
                </>
              )}
            </svg>

            <div
              style={{
                transform: `scale(${pricePop})`,
                backgroundColor: '#ff7a1a',
                color: '#ffffff',
                borderRadius: 24,
                padding: '20px 34px',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 27, fontWeight: 700 }}>{props.hook.priceDiffLabel}</span>
              <span style={{ fontSize: 40, fontWeight: 800 }}>{props.hook.priceDiffValue}</span>
            </div>

            <div
              style={{
                opacity: tagPop,
                transform: `translateY(${interpolate(tagPop, [0, 1], [16, 0])}px)`,
                backgroundColor: '#eaf8ef',
                border: `2.5px solid ${LIGHT.win}`,
                color: LIGHT.winInk,
                borderRadius: 20,
                padding: '16px 26px',
                width: '100%',
                textAlign: 'center',
                fontSize: 25,
                fontWeight: 800,
              }}
            >
              {props.hook.bottomTag}
            </div>
          </div>
        </div>
      )}

      <SyncedCaptions words={props.words} topPx={captionTopPx} />
    </AbsoluteFill>
  );
};
