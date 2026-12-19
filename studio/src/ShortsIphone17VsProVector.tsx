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
import voiceWordsData from '../public/iphone17_vs_pro/voice_full.words.json';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

interface WordItem {
  word: string;
  start: number;
  end: number;
}

const WORDS: WordItem[] = voiceWordsData as WordItem[];

const CAPTION_GROUPS: WordItem[][] = [];
for (let i = 0; i < WORDS.length; i += 3) {
  CAPTION_GROUPS.push(WORDS.slice(i, i + 3));
}

/**
 * Clean vector-styled caption pill positioned strictly inside Safe Zones
 */
const SyncedCaptions: React.FC<{ topPx: number }> = ({ topPx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const activeGroup = CAPTION_GROUPS.find((grp) => {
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

/**
 * FULL-SCREEN (100%) CLEAN VECTOR HOOK B-ROLL (0s -> 9.80s)
 * Pure solid brand colors + crisp animated SVG illustrations (zero raster photos)
 */
const VectorHookFullScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 15, stiffness: 130 } });
  const pricePop = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 12, stiffness: 150 } });
  const screenPop = spring({ frame: Math.max(0, frame - 132), fps, config: { damping: 14, stiffness: 140 } });

  const floatA = Math.sin(frame / 14) * 10;
  const floatB = Math.sin(frame / 14 + Math.PI) * 10;
  const waveOffset = (frame * 5) % 120;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: LIGHT.heroBg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '290px 52px 430px 52px',
        overflow: 'hidden',
      }}
    >
      {/* Subtle geometric vector rings in solid brand blue */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <circle cx="160" cy="300" r="220" fill="#0071e3" opacity="0.22" />
        <circle cx="940" cy="1620" r="280" fill="#0071e3" opacity="0.24" />
        <rect x="60" y="140" width="960" height="1640" rx="56" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="3" />
      </svg>

      {/* Top Brand Pill */}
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
        <span style={{ fontSize: 28, fontWeight: 800, color: LIGHT.ink, letterSpacing: '-0.02em' }}>
          Comparadois
        </span>
      </div>

      {/* Main Clean Solid White Vector Stage Card */}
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
        {/* Headline Hook */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: LIGHT.ink,
            textAlign: 'center',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
          }}
        >
          iPhone 17 vs 17 Pro
        </div>

        {/* Clean Vector Illustration: Two Minimalist Flat Phones + VS + Price Gap */}
        <svg width="860" height="360" viewBox="0 0 860 360">
          {/* Background soft solid stage */}
          <rect x="0" y="0" width="860" height="360" rx="30" fill="#edf3fc" />

          {/* Left Phone Vector (iPhone 17 — Clean Blue) */}
          <g transform={`translate(110, ${38 + floatA})`}>
            <rect x="0" y="0" width="170" height="284" rx="32" fill="#181b22" />
            <rect x="10" y="10" width="150" height="264" rx="24" fill="#0071e3" />
            {/* Dynamic Island */}
            <rect x="56" y="22" width="58" height="14" rx="7" fill="#181b22" />
            {/* 120 Hz clean bars inside screen */}
            <rect x="28" y="88" width="114" height="20" rx="10" fill="#ffffff" opacity="0.95" />
            <rect x="28" y="122" width="86" height="16" rx="8" fill="#bfdbfe" />
            <rect x="28" y="152" width="114" height="58" rx="16" fill="#ffffff" opacity="0.2" />
            <text x="85" y="191" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800" fontFamily="Inter, sans-serif">
              120 Hz
            </text>
            {/* Bottom label */}
            <rect x="22" y="230" width="126" height="30" rx="15" fill="#1d9b4a" />
            <text x="85" y="251" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily="Inter, sans-serif">
              iPhone 17
            </text>
          </g>

          {/* Center VS Badge & Animated Equality / Price Indicator */}
          <g transform="translate(430, 180)">
            <circle cx="0" cy="0" r="54" fill="#181b22" />
            <text x="0" y="14" textAnchor="middle" fill="#ffffff" fontSize="38" fontWeight="800" fontFamily="Inter, sans-serif">
              VS
            </text>
            {/* Dashed horizontal vector connector */}
            <line
              x1="-145"
              y1="0"
              x2="-62"
              y2="0"
              stroke="#0071e3"
              strokeWidth="6"
              strokeDasharray="12 10"
              strokeDashoffset={-waveOffset}
              strokeLinecap="round"
            />
            <line
              x1="62"
              y1="0"
              x2="145"
              y2="0"
              stroke="#ff7a1a"
              strokeWidth="6"
              strokeDasharray="12 10"
              strokeDashoffset={waveOffset}
              strokeLinecap="round"
            />
          </g>

          {/* Right Phone Vector (iPhone 17 Pro — Clean Orange Accent) */}
          <g transform={`translate(580, ${38 + floatB})`}>
            <rect x="0" y="0" width="170" height="284" rx="32" fill="#181b22" />
            <rect x="10" y="10" width="150" height="264" rx="24" fill="#0b4a94" />
            {/* Dynamic Island */}
            <rect x="56" y="22" width="58" height="14" rx="7" fill="#181b22" />
            {/* 3 Camera Dots Indicator */}
            <circle cx="52" cy="86" r="14" fill="#ffffff" opacity="0.92" />
            <circle cx="88" cy="86" r="14" fill="#ffffff" opacity="0.92" />
            <circle cx="124" cy="86" r="14" fill="#ff7a1a" />
            <rect x="28" y="122" width="114" height="16" rx="8" fill="#93c5fd" />
            <rect x="28" y="152" width="114" height="58" rx="16" fill="#ffffff" opacity="0.18" />
            <text x="85" y="191" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800" fontFamily="Inter, sans-serif">
              120 Hz
            </text>
            {/* Bottom label */}
            <rect x="22" y="230" width="126" height="30" rx="15" fill="#ff7a1a" />
            <text x="85" y="251" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily="Inter, sans-serif">
              17 Pro
            </text>
          </g>
        </svg>

        {/* Bold Solid Price Alert Pill */}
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
          <span style={{ fontSize: 28, fontWeight: 700 }}>Diferença de preço:</span>
          <span style={{ fontSize: 42, fontWeight: 800 }}>R$ 3.310</span>
        </div>

        {/* Clean Equality Tag */}
        <div
          style={{
            opacity: screenPop,
            transform: `translateY(${interpolate(screenPop, [0, 1], [16, 0])}px)`,
            backgroundColor: '#eaf8ef',
            border: `2.5px solid ${LIGHT.win}`,
            color: LIGHT.winInk,
            borderRadius: 20,
            padding: '16px 28px',
            width: '100%',
            textAlign: 'center',
            fontSize: 27,
            fontWeight: 800,
          }}
        >
          ✓ Mesma tela 6,3" OLED · 120 Hz · 3.000 nits
        </div>
      </div>
    </div>
  );
};

/**
 * BOTTOM 35% CLEAN VECTOR B-ROLL PANEL (9.80s -> 49.47s)
 * Pure flat vector SVG illustrations with solid Comparadois brand colors
 */
const VectorContextualBRoll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene timings synced to voice_full.words.json:
  // 0: Preço R$ 5.828 vs R$ 9.138 (9.80s -> 17.85s)
  // 1: Placar 6/8 + A19 Pro + 12GB RAM (17.85s -> 26.55s)
  // 2: 3 Câmeras + 4K 120fps + Bateria 3.998 mAh (26.55s -> 32.55s)
  // 3: Mesma Tela 6,3" OLED + Wi-Fi 7 + 177g (32.55s -> 40.70s)
  // 4: Custo-Benefício 9,6 vs 6,7 + Pergunta CTA (40.70s -> 49.47s)
  const scene = t < 17.85 ? 0 : t < 26.55 ? 1 : t < 32.55 ? 2 : t < 40.7 ? 3 : 4;
  const starts = [9.8, 17.85, 26.55, 32.55, 40.7];
  const localT = Math.max(0, t - starts[scene]);
  const fade = interpolate(localT, [0, 0.25], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: LIGHT.bg }}>
      {/* SCENE 0: CLEAN VECTOR PRICE BARS (Solid #edf3fc bg) */}
      {scene === 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            backgroundColor: '#edf3fc',
            padding: '54px 44px 34px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 34,
          }}
        >
          {/* Vector Wallet / Coin Tag SVG */}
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
                COMPARATIVO DE PREÇO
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
                - R$ 3.310 (36%)
              </span>
            </div>

            {/* Bar 1: iPhone 17 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink }}>iPhone 17</span>
                <span style={{ fontSize: 26, fontWeight: 800, color: LIGHT.primary }}>R$ 5.828</span>
              </div>
              <div style={{ height: 26, borderRadius: 13, backgroundColor: '#dbe7f9', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${interpolate(localT, [0.2, 1.4], [10, 64], { extrapolateRight: 'clamp' })}%`,
                    backgroundColor: LIGHT.primary,
                    borderRadius: 13,
                  }}
                />
              </div>
            </div>

            {/* Bar 2: iPhone 17 Pro */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink }}>iPhone 17 Pro</span>
                <span style={{ fontSize: 26, fontWeight: 800, color: '#ea580c' }}>R$ 9.138</span>
              </div>
              <div style={{ height: 26, borderRadius: 13, backgroundColor: '#fde8d7', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${interpolate(localT, [0.4, 1.8], [10, 100], { extrapolateRight: 'clamp' })}%`,
                    backgroundColor: '#ff7a1a',
                    borderRadius: 13,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 1: CLEAN VECTOR CHIP A19 PRO + RAM (Solid #0b4a94 bg) */}
      {scene === 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            backgroundColor: LIGHT.heroBg,
            padding: '54px 44px 34px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 34,
          }}
        >
          {/* Flat Vector CPU Chip SVG */}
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
            <text x="105" y="102" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800" fontFamily="Inter, sans-serif">
              A19
            </text>
            <text x="105" y="132" textAnchor="middle" fill="#bfdbfe" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
              PRO
            </text>
          </svg>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ color: '#93c5fd', fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
              PLACAR TÉCNICO · 6 DE 8 PRO
            </div>
            <div style={{ color: '#ffffff', fontSize: 40, fontWeight: 800, lineHeight: 1.08 }}>
              2,43M AnTuTu · 12 GB RAM
            </div>
            <div style={{ display: 'flex', gap: 14, marginTop: 4 }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#ffffff',
                  borderRadius: 18,
                  padding: '14px 18px',
                }}
              >
                <div style={{ color: LIGHT.muted, fontSize: 18, fontWeight: 700 }}>iPhone 17</div>
                <div style={{ color: LIGHT.ink, fontSize: 28, fontWeight: 800 }}>8 GB RAM</div>
              </div>
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#0071e3',
                  border: '2px solid #ffffff',
                  borderRadius: 18,
                  padding: '14px 18px',
                }}
              >
                <div style={{ color: '#dbeafe', fontSize: 18, fontWeight: 700 }}>17 Pro ✓</div>
                <div style={{ color: '#ffffff', fontSize: 28, fontWeight: 800 }}>12 GB RAM</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 2: CLEAN VECTOR TRIPLE CAMERA + BATTERY (Solid #f3f5f9 bg) */}
      {scene === 2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            backgroundColor: LIGHT.bg,
            padding: '54px 44px 34px 44px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left Card: Vector Triple Lens */}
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
              <rect x="6" y="6" width="112" height="112" rx="28" fill="#181b22" />
              <circle cx="42" cy="40" r="20" fill="#0071e3" stroke="#ffffff" strokeWidth="4" />
              <circle cx="42" cy="84" r="20" fill="#0071e3" stroke="#ffffff" strokeWidth="4" />
              <circle cx="84" cy="62" r="20" fill="#ff7a1a" stroke="#ffffff" strokeWidth="4" />
            </svg>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: LIGHT.primary }}>3 LENTES PRO</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.1 }}>
                4K 120 fps
              </div>
              <div style={{ fontSize: 20, fontWeight: 600, color: LIGHT.muted, marginTop: 4 }}>
                Principal 48 MP
              </div>
            </div>
          </div>

          {/* Right Card: Vector Battery Fill */}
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
              <div style={{ fontSize: 20, fontWeight: 800, color: LIGHT.winInk }}>MAIS BATERIA</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.1 }}>
                3.998 mAh
              </div>
              <div style={{ fontSize: 20, fontWeight: 600, color: LIGHT.muted, marginTop: 4 }}>
                vs 3.692 mAh
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 3: CLEAN VECTOR IDENTICAL OLED + LIGHT WEIGHT (Solid #edf3fc bg) */}
      {scene === 3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            backgroundColor: '#edf3fc',
            padding: '54px 44px 34px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 30,
          }}
        >
          {/* Vector Display + Wi-Fi 7 Icon */}
          <svg width="200" height="200" viewBox="0 0 200 200" style={{ flexShrink: 0 }}>
            <rect x="14" y="14" width="172" height="172" rx="40" fill="#0071e3" />
            <rect x="46" y="34" width="108" height="132" rx="22" fill="#ffffff" />
            <text x="100" y="96" textAnchor="middle" fill="#0071e3" fontSize="34" fontWeight="800" fontFamily="Inter, sans-serif">
              6,3"
            </text>
            <rect x="60" y="114" width="80" height="28" rx="14" fill="#1d9b4a" />
            <text x="100" y="134" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Inter, sans-serif">
              120 Hz
            </text>
          </svg>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ color: LIGHT.primary, fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
              IGUAIS NO ESSENCIAL
            </div>
            <div style={{ color: LIGHT.ink, fontSize: 38, fontWeight: 800, lineHeight: 1.08 }}>
              Mesma Tela OLED · 3.000 nits
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {['256 GB nos dois', 'Wi-Fi 7', 'iPhone 17: 177 g ✓'].map((tag, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: idx === 2 ? LIGHT.win : '#ffffff',
                    color: idx === 2 ? '#ffffff' : LIGHT.ink,
                    border: `2px solid ${idx === 2 ? LIGHT.win : LIGHT.line}`,
                    borderRadius: 16,
                    padding: '10px 16px',
                    fontSize: 21,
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

      {/* SCENE 4: CLEAN VECTOR COST-BENEFIT WINNER + CTA QUESTION (Solid #0b4a94 bg) */}
      {scene === 4 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            backgroundColor: LIGHT.heroBg,
            padding: '54px 44px 34px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 30,
          }}
        >
          {/* Vector Trophy / Medal Badge */}
          <svg width="200" height="200" viewBox="0 0 200 200" style={{ flexShrink: 0 }}>
            <circle cx="100" cy="100" r="88" fill="#1d9b4a" />
            <circle cx="100" cy="100" r="72" fill="#ffffff" />
            <text x="100" y="96" textAnchor="middle" fill="#1d9b4a" fontSize="50" fontWeight="800" fontFamily="Inter, sans-serif">
              9,6
            </text>
            <text x="100" y="130" textAnchor="middle" fill="#5e6573" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
              de 10
            </text>
          </svg>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ color: '#86efac', fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
              CAMPEÃO EM CUSTO-BENEFÍCIO
            </div>
            <div style={{ color: '#ffffff', fontSize: 38, fontWeight: 800, lineHeight: 1.08 }}>
              iPhone 17: 36% mais barato!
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
              Qual dos dois você levava? 👇
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const ShortsIphone17VsProVector: React.FC = () => {
  const frame = useCurrentFrame();

  // 100% Full-Screen Vector Hook (0s -> 9.80s, frame 294) -> Smooth transition to 65/35 Site + Vector B-Rolls
  const HOOK_END = 294;
  const TRANS_DUR = 14;

  const splitProgress = interpolate(frame, [HOOK_END, HOOK_END + TRANS_DUR], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Hook overlay fades out cleanly as 65/35 layout takes over
  const hookOverlayOpacity = interpolate(splitProgress, [0, 0.75], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Safe Zone caption position: during 100% vector hook -> y = 1480 (above 22% bottom UI); during 65/35 -> seam y = 1240
  const captionTopPx = interpolate(splitProgress, [0, 1], [1480, 1240]);

  // Smooth clamped scroll inside the Comparadois comparison page (zero blank void!)
  // 0: Hero & Prices (9.80s -> 17.85s) -> scroll 0
  // 1: Placar 2 vs 6 & Desempenho (17.85s -> 26.55s) -> scroll 420
  // 2: Câmeras & Bateria (26.55s -> 32.55s) -> scroll 860
  // 3: Tela & Dimensões (32.55s -> 40.70s) -> scroll 1220
  // 4: Custo-Benefício 9,6 vs 6,7 & Veredito (40.70s -> 49.47s) -> scroll 1520
  const scrollY = interpolate(
    frame,
    [0, 520, 550, 780, 810, 965, 995, 1210, 1240, 1484],
    [0, 0, 420, 420, 860, 860, 1220, 1220, 1520, 1520],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1117', fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('iphone17_vs_pro/voice_full.mp3')} />

      {/* 65/35 MAIN LAYOUT (underneath hook, revealed smoothly at 9.80s) */}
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
                fontSize: 17,
                fontWeight: 600,
                color: LIGHT.muted,
              }}
            >
              🔒 comparadois.com.br/celular/apple-iphone-17-vs-apple-iphone-17-pro
            </div>
          </div>

          {/* Scrollable Comparison Content */}
          <div style={{ position: 'relative', height: 'calc(100% - 92px)', overflow: 'hidden' }}>
            <div style={{ transform: `translateY(${-scrollY}px)` }}>
              {/* SECTION 1: HERO PRICE CARDS */}
              <div style={{ backgroundColor: LIGHT.heroBg, padding: '24px 26px 28px 26px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                  {[
                    {
                      name: 'iPhone 17',
                      price: 'R$ 5.828,00',
                      img: 'iphone17_vs_pro/iphone17.webp',
                      badge: 'MENOR PREÇO · -36%',
                      meta: '★ 5,0 · Mercado Livre',
                      win: true,
                    },
                    {
                      name: 'iPhone 17 Pro',
                      price: 'R$ 9.138,00',
                      img: 'iphone17_vs_pro/iphone17_pro.webp',
                      badge: '6 DE 8 SPECS',
                      meta: 'Novo · Mercado Livre',
                      win: false,
                    },
                  ].map((p, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: 26,
                        padding: '20px 18px',
                        textAlign: 'center',
                        border: p.win ? `3px solid ${LIGHT.win}` : '2px solid transparent',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-block',
                          backgroundColor: p.win ? LIGHT.winSoft : LIGHT.surface2,
                          color: p.win ? LIGHT.winInk : LIGHT.ink2,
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
                        <Img src={staticFile(p.img)} style={{ height: '100%', objectFit: 'contain' }} />
                      </div>
                      <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.ink }}>{p.name}</div>
                      <div style={{ fontSize: 32, fontWeight: 800, color: p.win ? LIGHT.primary : LIGHT.ink, margin: '4px 0' }}>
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
                    Placar de atributos (8 comparados)
                  </div>
                  <div style={{ display: 'flex', height: 22, borderRadius: 11, overflow: 'hidden', marginBottom: 18 }}>
                    <div style={{ width: '25%', backgroundColor: LIGHT.primary }} />
                    <div style={{ width: '75%', backgroundColor: '#ff7a1a' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18, fontSize: 20, fontWeight: 800 }}>
                    <span style={{ color: LIGHT.primary }}>iPhone 17: 2 vitórias (25%)</span>
                    <span style={{ color: '#ea580c' }}>17 Pro: 6 vitórias (75%)</span>
                  </div>
                  {[
                    ['Processador', 'Apple A19', 'Apple A19 Pro', 'none'],
                    ['AnTuTu', '2.109.773', '2.430.575', 'right'],
                    ['Memória RAM', '8 GB', '12 GB', 'right'],
                    ['Geekbench', '9.360 pts', '9.923 pts', 'right'],
                  ].map(([label, v1, v2, win], idx) => (
                    <div key={idx} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: LIGHT.muted, marginBottom: 4 }}>{label}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div style={{ padding: '11px 12px', borderRadius: 14, backgroundColor: LIGHT.surface2, border: `1.5px solid ${LIGHT.line}`, fontSize: 21, fontWeight: 700, textAlign: 'center', color: LIGHT.ink }}>
                          {v1}
                        </div>
                        <div style={{ padding: '11px 12px', borderRadius: 14, backgroundColor: win === 'right' ? LIGHT.winSoft : LIGHT.surface2, border: `2px solid ${win === 'right' ? LIGHT.win : LIGHT.line}`, fontSize: 21, fontWeight: 800, textAlign: 'center', color: win === 'right' ? LIGHT.winInk : LIGHT.ink }}>
                          {win === 'right' ? `✓ ${v2}` : v2}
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
                    Câmeras & Bateria
                  </div>
                  {[
                    ['Câmeras traseiras', '2 lentes (48 MP)', '3 lentes (48 MP)', 'right'],
                    ['Gravação de vídeo', '4K a 60 fps', '4K a 120 fps', 'right'],
                    ['Bateria', '3.692 mAh', '3.998 mAh', 'right'],
                  ].map(([label, v1, v2, win], idx) => (
                    <div key={idx} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: LIGHT.muted, marginBottom: 4 }}>{label}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div style={{ padding: '11px 12px', borderRadius: 14, backgroundColor: LIGHT.surface2, border: `1.5px solid ${LIGHT.line}`, fontSize: 21, fontWeight: 700, textAlign: 'center', color: LIGHT.ink }}>
                          {v1}
                        </div>
                        <div style={{ padding: '11px 12px', borderRadius: 14, backgroundColor: LIGHT.winSoft, border: `2px solid ${LIGHT.win}`, fontSize: 21, fontWeight: 800, textAlign: 'center', color: LIGHT.winInk }}>
                          ✓ {v2}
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
                    Tela, Conectividade & Peso
                  </div>
                  {[
                    ['Tela OLED LTPO', '6,3" · 120 Hz · 3.000 nits', '6,3" · 120 Hz · 3.000 nits', 'tie'],
                    ['Armazenamento / Wi-Fi', '256 GB · Wi-Fi 7', '256 GB · Wi-Fi 7', 'tie'],
                    ['Peso / Espessura', '177 g · 0,80 cm', '206 g · 0,88 cm', 'left'],
                  ].map(([label, v1, v2, win], idx) => (
                    <div key={idx} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: LIGHT.muted, marginBottom: 4 }}>{label}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div style={{ padding: '11px 12px', borderRadius: 14, backgroundColor: win === 'left' ? LIGHT.winSoft : LIGHT.primarySoft, border: `2px solid ${win === 'left' ? LIGHT.win : LIGHT.primary}`, fontSize: 20, fontWeight: 800, textAlign: 'center', color: win === 'left' ? LIGHT.winInk : LIGHT.primary }}>
                          {win === 'left' ? `✓ ${v1}` : v1}
                        </div>
                        <div style={{ padding: '11px 12px', borderRadius: 14, backgroundColor: win === 'tie' ? LIGHT.primarySoft : LIGHT.surface2, border: `2px solid ${win === 'tie' ? LIGHT.primary : LIGHT.line}`, fontSize: 20, fontWeight: 700, textAlign: 'center', color: win === 'tie' ? LIGHT.primary : LIGHT.ink }}>
                          {v2}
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
                    Nota de Custo-benefício
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div style={{ backgroundColor: LIGHT.primarySoft, border: `3px solid ${LIGHT.primary}`, borderRadius: 20, padding: '18px 14px', textAlign: 'center' }}>
                      <div style={{ fontSize: 22, fontWeight: 800, color: LIGHT.ink, marginBottom: 4 }}>iPhone 17</div>
                      <div style={{ fontSize: 58, fontWeight: 800, color: LIGHT.primary, lineHeight: 1 }}>
                        9,6<span style={{ fontSize: 26, color: LIGHT.muted }}>/10</span>
                      </div>
                    </div>
                    <div style={{ backgroundColor: LIGHT.surface2, border: `2px solid ${LIGHT.line}`, borderRadius: 20, padding: '18px 14px', textAlign: 'center' }}>
                      <div style={{ fontSize: 22, fontWeight: 800, color: LIGHT.ink, marginBottom: 4 }}>17 Pro</div>
                      <div style={{ fontSize: 58, fontWeight: 800, color: LIGHT.ink, lineHeight: 1 }}>
                        6,7<span style={{ fontSize: 26, color: LIGHT.muted }}>/10</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: '#ffffff', borderRadius: 26, border: `2.5px solid ${LIGHT.win}`, padding: '24px' }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: LIGHT.winInk, marginBottom: 4 }}>
                    Qual escolher?
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.15, marginBottom: 12 }}>
                    Apple iPhone 17 é a escolha mais equilibrada
                  </div>
                  <div style={{ fontSize: 22, color: LIGHT.ink2, lineHeight: 1.45, fontWeight: 600 }}>
                    • Lidera em custo-benefício (9,6 contra 6,7)<br />
                    • 17 Pro vence em 6 de 8 especificações<br />
                    • iPhone 17 está 36% mais barato (- R$ 3.310)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM 35%: CLEAN VECTOR B-ROLLS */}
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
          <VectorContextualBRoll />
        </div>
      </div>

      {/* 100% FULL-SCREEN VECTOR HOOK OVERLAY (0s -> 9.80s) */}
      {hookOverlayOpacity > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, opacity: hookOverlayOpacity, zIndex: 60 }}>
          <VectorHookFullScreen />
        </div>
      )}

      <SyncedCaptions topPx={captionTopPx} />
    </AbsoluteFill>
  );
};
