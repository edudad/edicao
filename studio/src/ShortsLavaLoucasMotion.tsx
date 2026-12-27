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
import wordsLava from '../public/brastemp_vs_electrolux/voice_full.words.json';
import { RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

interface WordItem {
  word: string;
  start: number;
  end: number;
}

const WORDS = wordsLava as WordItem[];
const BRASTEMP_IMG = 'brastemp_vs_electrolux/brastemp_blf08bb.webp';
const ELECTROLUX_IMG = 'brastemp_vs_electrolux/electrolux_lb08e.webp';
const LOGO_IMG = 'brand/logo_comparadois.png';

const C = {
  bg: '#090f1a',
  card: '#111b2e',
  card2: '#16233a',
  blue: '#0071e3',
  blueLight: '#4da3ff',
  blueSoft: '#93c5fd',
  green: '#1d9b4a',
  greenBright: '#4ade80',
  orange: '#ff7a1a',
  white: '#ffffff',
  muted: '#94a3b8',
};

const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const groups: WordItem[][] = [];
  for (let i = 0; i < WORDS.length; i += 3) {
    groups.push(WORDS.slice(i, i + 3));
  }

  const activeGroup = groups.find((grp) => {
    const first = grp[0];
    const last = grp[grp.length - 1];
    return t >= first.start - 0.05 && t <= last.end + 0.2;
  });

  if (!activeGroup) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 1475,
        left: 44,
        right: 44,
        transform: 'translateY(-50%)',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 90,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(17, 27, 46, 0.92)',
          borderRadius: 24,
          padding: '15px 30px',
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 15px',
          border: '2px solid rgba(77, 163, 255, 0.32)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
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
                fontSize: 42,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                color: isCurrent ? C.greenBright : '#ffffff',
                transform: isCurrent ? 'scale(1.07)' : 'scale(1)',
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

export const ShortsLavaLoucasMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // 6 Kinetic V04 Scenes synced to exact Whisper timestamps:
  // S1: 0.0 -> 7.5s (Hook: 4x0 sweep + cheapest!)
  // S2: 7.5 -> 19.8s (Showroom studio reveal + rolling prices R$ 1.804 vs R$ 1.655 - R$ 149)
  // S3: 19.8 -> 32.8s (4x0 Technical Sweep: 4 staggered Electrolux wins)
  // S4: 32.8 -> 41.1s (Water economy 8,5 L + Brastemp -4 cm width nuance)
  // S5: 41.1 -> 46.3s (Cost-benefit winner: Electrolux 9,4 vs Brastemp 7,8)
  // S6: 46.3 -> 48.67s (Interactive Poll CTA)
  const scene =
    t < 7.5 ? 1 : t < 19.8 ? 2 : t < 32.8 ? 3 : t < 41.1 ? 4 : t < 46.3 ? 5 : 6;

  const sceneStartSec = [0, 0, 7.5, 19.8, 32.8, 41.1, 46.3][scene];
  const localFrame = Math.max(0, Math.round((t - sceneStartSec) * fps));
  const localT = Math.max(0, t - sceneStartSec);

  const gridShift = (frame * 1.6) % 80;
  const glowPulse = 0.22 + Math.sin(frame / 18) * 0.06;

  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });
  const enter2 = spring({ frame: Math.max(0, localFrame - 8), fps, config: { damping: 14, stiffness: 150 } });
  const enter3 = spring({ frame: Math.max(0, localFrame - 16), fps, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('brastemp_vs_electrolux/voice_full.mp3')} />

      {/* ANIMATED DARK TECH TELEMETRY GRID */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <defs>
          <pattern id="lavaGrid" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${gridShift})`}>
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#4da3ff" strokeOpacity="0.08" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#lavaGrid)" />
        <circle cx="180" cy="340" r="340" fill="#0071e3" opacity={glowPulse} />
        <circle cx="920" cy="1480" r="360" fill="#1d9b4a" opacity={glowPulse * 0.85} />
      </svg>

      {/* PERSISTENT TOP BRAND PILL (SAFE ZONE) */}
      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: 'rgba(17, 27, 46, 0.88)',
            border: '2px solid rgba(77, 163, 255, 0.35)',
            padding: '10px 24px',
            borderRadius: RADIUS.pill,
          }}
        >
          <Img src={staticFile(LOGO_IMG)} style={{ width: 32, height: 32, borderRadius: 8 }} />
          <span style={{ fontSize: 22, fontWeight: 900, color: '#ffffff', letterSpacing: '0.02em' }}>
            comparadois.com.br/lava-loucas
          </span>
        </div>
      </div>

      {/* ===================================================================
       * SCENE 1: KINETIC HOOK — 4x0 SWEEP & CHEAPEST (0 - 7.5s)
       * =================================================================== */}
      {scene === 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '380px 52px 460px 52px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 32,
          }}
        >
          <div style={{ textAlign: 'center', transform: `scale(${interpolate(enter, [0, 1], [0.82, 1])})`, opacity: enter }}>
            <div style={{ fontSize: 25, fontWeight: 800, color: C.blueLight, letterSpacing: '0.1em' }}>
              PLACAR NA FICHA TÉCNICA
            </div>
            <div style={{ fontSize: 132, fontWeight: 900, color: '#ffffff', lineHeight: 0.96, letterSpacing: '-0.04em', marginTop: 6 }}>
              <span style={{ color: C.greenBright }}>4</span> × 0
            </div>
          </div>

          <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(29,155,74,0.18)',
                border: `3px solid ${C.green}`,
                borderRadius: 30,
                padding: '28px 20px',
                textAlign: 'center',
                transform: `translateX(${interpolate(enter2, [0, 1], [-180, 0])}px)`,
                opacity: enter2,
              }}
            >
              <div style={{ fontSize: 54 }}>✨</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#ffffff', marginTop: 8 }}>ELECTROLUX</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.greenBright, marginTop: 4 }}>LB08E · 8 Serviços</div>
            </div>

            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 999,
                backgroundColor: C.bg,
                border: `4px solid ${C.blue}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transform: `scale(${enter3})`,
                boxShadow: '0 0 36px rgba(0,113,227,0.55)',
              }}
            >
              <Img src={staticFile(LOGO_IMG)} style={{ width: 78, height: 78, borderRadius: 999 }} />
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,113,227,0.16)',
                border: `3px solid ${C.blue}`,
                borderRadius: 30,
                padding: '28px 20px',
                textAlign: 'center',
                transform: `translateX(${interpolate(enter2, [0, 1], [180, 0])}px)`,
                opacity: enter2,
              }}
            >
              <div style={{ fontSize: 54 }}>🍽️</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#ffffff', marginTop: 8 }}>BRASTEMP</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.blueSoft, marginTop: 4 }}>BLF08BB · 8 Serviços</div>
            </div>
          </div>

          <div
            style={{
              width: '100%',
              backgroundColor: C.orange,
              color: '#ffffff',
              borderRadius: 24,
              padding: '24px 30px',
              textAlign: 'center',
              fontSize: 35,
              fontWeight: 900,
              transform: `scale(${spring({ frame: Math.max(0, frame - 130), fps, config: { damping: 12, stiffness: 180 } })})`,
              boxShadow: '0 18px 44px rgba(255,122,26,0.35)',
            }}
          >
            💸 E AINDA É A MAIS BARATA!
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 2: V04 SHOWROOM STUDIO REVEAL + PRICES (7.5s - 19.8s)
       * =================================================================== */}
      {scene === 2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 44px 480px 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            justifyContent: 'center',
          }}
        >
          {/* Brastemp Showroom Studio Card */}
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              border: `3px solid ${C.blue}`,
              background: 'linear-gradient(130deg, #111b2e 0%, #162540 100%)',
              padding: '28px 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 22,
              transform: `translateX(${interpolate(enter, [0, 1], [-220, 0])}px)`,
              opacity: enter,
            }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: C.blue,
                  color: '#ffffff',
                  padding: '7px 18px',
                  borderRadius: RADIUS.pill,
                  fontSize: 19,
                  fontWeight: 900,
                }}
              >
                🍽️ 8 SERVIÇOS · BANCADA
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#ffffff', lineHeight: 1.04 }}>
                Brastemp BLF08BB
              </div>
              <div style={{ fontSize: 64, fontWeight: 900, color: C.blueLight, lineHeight: 1 }}>
                R$ {Math.round(interpolate(localT, [4.2, 5.8], [0, 1804], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })).toLocaleString('pt-BR')}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.muted }}>5 programas · 50 dB · 51 cm</div>
            </div>
            <div
              style={{
                width: 260,
                height: 260,
                borderRadius: 26,
                backgroundColor: '#ffffff',
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Img src={staticFile(BRASTEMP_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          </div>

          {/* Electrolux Showroom Studio Card (slides in at 14.0s => localFrame 195) */}
          {(() => {
            const spE = spring({ frame: Math.max(0, localFrame - 190), fps, config: { damping: 14, stiffness: 150 } });
            const badgePop = spring({ frame: Math.max(0, localFrame - 295), fps, config: { damping: 12, stiffness: 180 } });
            return (
              <div
                style={{
                  flex: 1,
                  borderRadius: 32,
                  border: `3.5px solid ${C.green}`,
                  background: 'linear-gradient(130deg, #0d2219 0%, #111b2e 100%)',
                  padding: '28px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 22,
                  transform: `translateX(${interpolate(spE, [0, 1], [220, 0])}px)`,
                  opacity: spE,
                }}
              >
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      backgroundColor: C.green,
                      color: '#ffffff',
                      padding: '7px 18px',
                      borderRadius: RADIUS.pill,
                      fontSize: 19,
                      fontWeight: 900,
                      transform: `scale(${interpolate(badgePop, [0, 1], [0.95, 1.05])})`,
                    }}
                  >
                    🏆 - R$ 149 MAIS BARATA (-8%)
                  </div>
                  <div style={{ fontSize: 38, fontWeight: 900, color: '#ffffff', lineHeight: 1.04 }}>
                    Electrolux LB08E
                  </div>
                  <div style={{ fontSize: 64, fontWeight: 900, color: C.greenBright, lineHeight: 1 }}>
                    R$ {Math.round(interpolate(localT, [7.8, 9.6], [0, 1655], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })).toLocaleString('pt-BR')}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: '#dcfce7' }}>Experience · 7 programas · 46 dB</div>
                </div>
                <div
                  style={{
                    width: 260,
                    height: 260,
                    borderRadius: 26,
                    backgroundColor: '#ffffff',
                    padding: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Img src={staticFile(ELECTROLUX_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ===================================================================
       * SCENE 3: 4x0 TECHNICAL SWEEP — ELECTROLUX WINS ALL 4 (19.8s - 32.8s)
       * =================================================================== */}
      {scene === 3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              backgroundColor: C.card,
              border: `3px solid ${C.green}`,
              borderRadius: 28,
              padding: '24px 28px',
              opacity: enter,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 22, fontWeight: 900, color: C.greenBright }}>PLACAR TÉCNICO (4 ITENS)</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: '#ffffff' }}>Electrolux 4 × 0 Brastemp</span>
            </div>
            <div style={{ display: 'flex', height: 22, borderRadius: 11, overflow: 'hidden', backgroundColor: '#1e293b' }}>
              <div style={{ width: `${interpolate(localT, [0.3, 1.8], [10, 100], { extrapolateRight: 'clamp' })}%`, backgroundColor: C.green }} />
            </div>
          </div>

          {[
            { delay: 125, icon: '🧼', title: 'Mais Programas', val: '7 vs 5 (Brastemp)' },
            { delay: 200, icon: '🔥', title: 'Função Higienizar', val: 'Alta temperatura ✓' },
            { delay: 270, icon: '🔇', title: 'Mais Silenciosa', val: '46 dB (vs 50 dB)' },
            { delay: 335, icon: '⚡', title: 'Menos Energia', val: '0,74 vs 0,78 kWh' },
          ].map((item, idx) => {
            const sp = spring({ frame: Math.max(0, localFrame - item.delay), fps, config: { damping: 14, stiffness: 170 } });
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: C.card2,
                  border: `2.5px solid ${C.green}`,
                  borderRadius: 24,
                  padding: '22px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: sp,
                  transform: `translateX(${interpolate(sp, [0, 1], [-80, 0])}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontSize: 34 }}>{item.icon}</span>
                  <span style={{ fontSize: 27, fontWeight: 900, color: '#ffffff' }}>{item.title}</span>
                </div>
                <span style={{ fontSize: 25, fontWeight: 900, color: C.greenBright }}>{item.val}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================================================================
       * SCENE 4: WATER ECONOMY 8,5 L + COMPACT BRASTEMP NUANCE (32.8s - 41.1s)
       * =================================================================== */}
      {scene === 4 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #0b2d52 0%, #111b2e 100%)',
              border: `3.5px solid ${C.blue}`,
              borderRadius: 34,
              padding: '36px 34px',
              textAlign: 'center',
              transform: `scale(${enter})`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: C.blueSoft, letterSpacing: '0.08em' }}>
              💧 ECONOMIA DE ÁGUA NAS DUAS
            </div>
            <div style={{ fontSize: 96, fontWeight: 900, color: '#ffffff', lineHeight: 1.0, marginTop: 10 }}>
              8,5 <span style={{ color: C.blueLight, fontSize: 54 }}>LITROS</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#dbeafe', marginTop: 10 }}>
              por ciclo completo de 8 serviços!
            </div>
          </div>

          {/* Brastemp -4 cm nuance pops at 36.5s => localFrame 110 */}
          {(() => {
            const spB = spring({ frame: Math.max(0, localFrame - 105), fps, config: { damping: 14, stiffness: 150 } });
            return (
              <div
                style={{
                  backgroundColor: C.card,
                  border: `2.5px solid ${C.orange}`,
                  borderRadius: 30,
                  padding: '30px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  opacity: spB,
                  transform: `translateY(${interpolate(spB, [0, 1], [40, 0])}px)`,
                }}
              >
                <div style={{ fontSize: 21, fontWeight: 900, color: C.orange, letterSpacing: '0.06em' }}>
                  📏 ÚNICA VANTAGEM DA BRASTEMP
                </div>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#ffffff', lineHeight: 1.1 }}>
                  4 cm mais estreita na bancada
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 6 }}>
                  <div style={{ backgroundColor: 'rgba(255,122,26,0.16)', border: `2px solid ${C.orange}`, borderRadius: 18, padding: '14px 16px', textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#fed7aa' }}>Brastemp</div>
                    <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff' }}>51 cm ✓</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,255,255,0.15)', borderRadius: 18, padding: '14px 16px', textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: C.muted }}>Electrolux</div>
                    <div style={{ fontSize: 34, fontWeight: 900, color: '#cbd5e1' }}>55 cm</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ===================================================================
       * SCENE 5: COST-BENEFIT WINNER — 9,4 vs 7,8 (41.1s - 46.3s)
       * =================================================================== */}
      {scene === 5 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div style={{ textAlign: 'center', opacity: enter }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.greenBright, letterSpacing: '0.08em' }}>
              NOTA DE CUSTO-BENEFÍCIO
            </div>
            <div style={{ fontSize: 50, fontWeight: 900, color: '#ffffff', lineHeight: 1.05, marginTop: 6 }}>
              Electrolux vence fácil! 🏆
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            <div
              style={{
                background: 'linear-gradient(160deg, #0d2b1c 0%, #111b2e 100%)',
                border: `4px solid ${C.green}`,
                borderRadius: 34,
                padding: '34px 22px',
                textAlign: 'center',
                transform: `scale(${enter})`,
                boxShadow: '0 22px 54px rgba(29,155,74,0.3)',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright }}>🏆 VENCEDORA</div>
              <div style={{ fontSize: 102, fontWeight: 900, color: '#ffffff', lineHeight: 1.05, marginTop: 10 }}>
                9,4
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#86efac', marginTop: 10 }}>de 10</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff', marginTop: 16 }}>Electrolux LB08E</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.greenBright, marginTop: 4 }}>R$ 1.655 (-8%)</div>
            </div>

            <div
              style={{
                backgroundColor: C.card,
                border: `2.5px solid ${C.blue}`,
                borderRadius: 34,
                padding: '34px 22px',
                textAlign: 'center',
                transform: `scale(${enter2})`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, color: C.blueSoft }}>51 CM LARGURA</div>
              <div style={{ fontSize: 102, fontWeight: 900, color: '#cbd5e1', lineHeight: 1.05, marginTop: 10 }}>
                7,8
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: C.muted, marginTop: 10 }}>de 10</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff', marginTop: 16 }}>Brastemp BLF08BB</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.blueLight, marginTop: 4 }}>R$ 1.804</div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 6: INTERACTIVE POLL CTA (46.3s - 48.67s)
       * =================================================================== */}
      {scene === 6 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 30,
                border: `4px solid ${C.green}`,
                height: 350,
                padding: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${enter})`,
              }}
            >
              <Img src={staticFile(ELECTROLUX_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 30,
                border: `4px solid ${C.blue}`,
                height: 350,
                padding: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${enter2})`,
              }}
            >
              <Img src={staticFile(BRASTEMP_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          </div>

          <div
            style={{
              backgroundColor: C.card2,
              border: `2.5px solid ${C.blue}`,
              borderRadius: 30,
              padding: '28px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              transform: `scale(${enter})`,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff', textAlign: 'center' }}>
              Qual você colocaria na cozinha? 👇
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, width: '100%' }}>
              <div
                style={{
                  backgroundColor: C.green,
                  color: '#ffffff',
                  borderRadius: 20,
                  padding: '18px 16px',
                  textAlign: 'center',
                  fontSize: 26,
                  fontWeight: 900,
                }}
              >
                ✨ ELECTROLUX
              </div>
              <div
                style={{
                  backgroundColor: C.blue,
                  color: '#ffffff',
                  borderRadius: 20,
                  padding: '18px 16px',
                  textAlign: 'center',
                  fontSize: 26,
                  fontWeight: 900,
                }}
              >
                🍽️ BRASTEMP
              </div>
            </div>
          </div>
        </div>
      )}

      <KineticCaptions />
    </AbsoluteFill>
  );
};
