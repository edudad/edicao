import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { LIGHT, RADIUS } from './theme';
import voiceWordsData from '../public/iphone17/voice_eduardo.words.json';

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

export interface ShortsEduardoProps {
  avatarMode: 'pip' | 'ai-video';
}

const isSpeakingAt = (t: number) =>
  WORDS.some((w) => t >= w.start - 0.04 && t <= w.end + 0.08);

const AvatarVisual: React.FC<{
  mode: 'pip' | 'ai-video';
  style?: React.CSSProperties;
}> = ({ mode, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const speaking = isSpeakingAt(t);

  if (mode === 'ai-video') {
    return (
      <Loop durationInFrames={240}>
        <OffthreadVideo
          src={staticFile('iphone17/avatar_ai_loop.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 22%',
            ...style,
          }}
        />
      </Loop>
    );
  }

  // Subtle lifelike breathing + speaking micro-motion for static realistic avatar
  const breathScale = 1.04 + Math.sin(t * 2.4) * 0.014 + (speaking ? Math.sin(t * 14) * 0.008 : 0);
  const nodY = speaking ? Math.sin(t * 9) * 2.5 : Math.sin(t * 1.8) * 1.2;

  return (
    <Img
      src={staticFile('avatar_oficial.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center 20%',
        transform: `scale(${breathScale}) translateY(${nodY}px)`,
        ...style,
      }}
    />
  );
};

const FloatingCreatorBubble: React.FC<{
  mode: 'pip' | 'ai-video';
  visible: boolean;
}> = ({ mode, visible }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (!visible) return null;

  const speaking = isSpeakingAt(t);
  const ringPulse = speaking ? 1 + Math.sin(t * 16) * 0.045 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        right: 34,
        bottom: 350,
        zIndex: 75,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 236,
          height: 236,
          borderRadius: 999,
          padding: 7,
          background: speaking
            ? 'linear-gradient(135deg, #0071e3, #4da3ff, #1d9b4a)'
            : 'linear-gradient(135deg, #0b4a94, #0071e3)',
          boxShadow: speaking
            ? '0 14px 40px rgba(0, 113, 227, 0.45)'
            : '0 12px 32px rgba(0, 0, 0, 0.28)',
          transform: `scale(${ringPulse})`,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 999,
            overflow: 'hidden',
            backgroundColor: LIGHT.surface,
            border: '4px solid #ffffff',
          }}
        >
          <AvatarVisual mode={mode} />
        </div>
      </div>
    </div>
  );
};

const TouchCursor: React.FC<{
  x: number;
  y: number;
  tapFrame?: number;
  visible?: boolean;
}> = ({ x, y, tapFrame, visible = true }) => {
  const frame = useCurrentFrame();
  if (!visible) return null;

  const isTapping = tapFrame !== undefined && frame >= tapFrame && frame <= tapFrame + 16;
  const tapProgress = isTapping ? (frame - tapFrame!) / 16 : 0;
  const scale = isTapping ? interpolate(tapProgress, [0, 0.3, 1], [1, 0.78, 1]) : 1;
  const rippleScale = isTapping ? interpolate(tapProgress, [0, 1], [0.6, 2.3]) : 0;
  const rippleOpacity = isTapping ? interpolate(tapProgress, [0, 0.2, 1], [0, 0.55, 0]) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      {isTapping && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 72,
            height: 72,
            borderRadius: 999,
            border: `4px solid ${LIGHT.primary}`,
            transform: `translate(-50%, -50%) scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}
      <div
        style={{
          width: 58,
          height: 58,
          borderRadius: 999,
          backgroundColor: 'rgba(0, 113, 227, 0.22)',
          border: '4px solid rgba(255, 255, 255, 0.95)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};

const SyncedCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const activeGroup = CAPTION_GROUPS.find((grp) => {
    const first = grp[0];
    const last = grp[grp.length - 1];
    return t >= first.start - 0.05 && t <= last.end + 0.28;
  });

  if (!activeGroup) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 185,
        left: 44,
        right: 44,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 80,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(24, 27, 34, 0.94)',
          border: '2px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 24,
          padding: '18px 30px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 14px',
          maxWidth: 960,
        }}
      >
        {activeGroup.map((w, idx) => {
          const isCurrent = t >= w.start - 0.03 && t <= w.end + 0.06;
          return (
            <span
              key={`${w.word}-${idx}`}
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: isCurrent ? '#4da3ff' : '#ffffff',
                transform: isCurrent ? 'scale(1.07)' : 'scale(1)',
                display: 'inline-block',
                lineHeight: 1.15,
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

export const ShortsEduardo: React.FC<ShortsEduardoProps> = ({ avatarMode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scroll choreography locked to Eduardo's cloned voice timestamps
  const scrollY = interpolate(
    t,
    [0, 7.5, 8.3, 16.3, 17.2, 20.2, 21.0, 25.8, 26.6, 32.6, 33.5, 37.9],
    [0, 0, -100, -100, -760, -760, -1280, -1280, -1580, -1580, -2080, -2080],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) }
  );

  // Opening Hook (0s to 7.6s)
  const hookOpacity = interpolate(t, [0, 0.2, 7.1, 7.65], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const hookScale = spring({ frame, fps, config: { damping: 160, stiffness: 220 } });

  // Score bar fill (16.8s+)
  const barProgress = interpolate(t, [16.9, 18.0], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Toggle "Mostrar só diferenças" turns ON at t=20.7s
  const diffToggleOn = t >= 20.7;

  // Final CTA overlay (37.9s -> end)
  const ctaOpacity = interpolate(t, [37.8, 38.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaScale = spring({
    frame: Math.max(0, frame - Math.round(37.9 * fps)),
    fps,
    config: { damping: 160, stiffness: 200 },
  });

  // Animated touch cursor choreography
  let cursorVisible = false;
  let cursorX = 540;
  let cursorY = 960;
  let tapFrame: number | undefined = undefined;

  if (t >= 10.0 && t <= 14.0) {
    cursorVisible = true;
    cursorX = interpolate(t, [10.0, 10.6], [540, 290], { extrapolateRight: 'clamp' });
    cursorY = interpolate(t, [10.0, 10.6], [1100, 960], { extrapolateRight: 'clamp' });
    tapFrame = Math.round(10.7 * fps);
  } else if (t > 14.0 && t <= 16.3) {
    cursorVisible = true;
    cursorX = interpolate(t, [14.0, 14.5], [290, 790], { extrapolateRight: 'clamp' });
    cursorY = 960;
    tapFrame = Math.round(14.7 * fps);
  } else if (t >= 20.0 && t <= 21.6) {
    cursorVisible = true;
    cursorX = interpolate(t, [20.0, 20.6], [540, 825], { extrapolateRight: 'clamp' });
    cursorY = interpolate(t, [20.0, 20.6], [760, 485], { extrapolateRight: 'clamp' });
    tapFrame = Math.round(20.7 * fps);
  } else if (t >= 40.6 && t <= 43.4) {
    cursorVisible = true;
    cursorX = interpolate(t, [40.6, 41.2], [780, 610], { extrapolateRight: 'clamp' });
    cursorY = interpolate(t, [40.6, 41.2], [1340, 1145], { extrapolateRight: 'clamp' });
    tapFrame = Math.round(41.4 * fps);
  }

  // Row highlights synced to exact timestamps
  const activeRam = t >= 20.8 && t <= 22.0;
  const activeCam = t >= 22.0 && t <= 23.2;
  const activeBat = t >= 23.2 && t <= 26.2;
  const activeTela = t >= 27.8 && t <= 30.0;
  const activePeso = t >= 30.0 && t <= 31.6;

  // Show floating creator bubble during the site walkthrough (between Hook and CTA)
  const showBubble = t >= 7.4 && t < 38.0;

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT.bg, fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('iphone17/voice_eduardo.mp3')} />

      {/* FIXED MOBILE BROWSER CHROME + COMPARADOIS GLASS HEADER */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: 'rgba(251, 251, 253, 0.96)',
          borderBottom: `2px solid ${LIGHT.line}`,
          paddingTop: 58,
          paddingBottom: 18,
          paddingLeft: 32,
          paddingRight: 32,
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        }}
      >
        <div
          style={{
            backgroundColor: LIGHT.surface2,
            border: `1.5px solid ${LIGHT.line}`,
            borderRadius: RADIUS.pill,
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 16,
            fontSize: 24,
            color: LIGHT.ink2,
            fontWeight: 500,
          }}
        >
          <span style={{ color: LIGHT.win }}>🔒</span>
          <span>comparadois.com.br/celular/iphone-17-vs-pro-max</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 11,
                backgroundColor: '#181b22',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 18,
              }}
            >
              vs
            </div>
            <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.025em', color: LIGHT.ink }}>
              Comparadois
            </span>
          </div>
          <div
            style={{
              padding: '8px 20px',
              borderRadius: RADIUS.pill,
              backgroundColor: LIGHT.primarySoft,
              color: LIGHT.primary,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Celulares
          </div>
        </div>
      </div>

      {/* SCROLLING COMPARADOIS WEBPAGE CONTENT */}
      <div
        style={{
          position: 'absolute',
          top: 215,
          left: 0,
          right: 0,
          transform: `translateY(${scrollY}px)`,
        }}
      >
        {/* SECTION 1: BREADCRUMB + H1 + PRODUCT PRICE CARDS */}
        <div style={{ padding: '26px 36px 36px 36px' }}>
          <div style={{ fontSize: 22, color: LIGHT.muted, marginBottom: 10 }}>
            Início / Celulares / Comparação
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: LIGHT.ink,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              marginBottom: 28,
            }}
          >
            Apple iPhone 17 <span style={{ color: LIGHT.muted, fontWeight: 600 }}>vs</span> Apple iPhone 17 Pro Max
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            {[
              {
                name: 'Apple iPhone 17',
                img: staticFile('iphone17/iphone17.webp'),
                price: 'R$ 5.909,95',
                rating: '★ 4,3',
                highlight: t >= 10.0 && t <= 14.0,
              },
              {
                name: 'iPhone 17 Pro Max',
                img: staticFile('iphone17/iphone17_promax.webp'),
                price: 'R$ 10.069,05',
                rating: '★ 4,0',
                highlight: t > 14.0 && t <= 16.3,
              },
            ].map((p) => (
              <div
                key={p.name}
                style={{
                  backgroundColor: LIGHT.surface,
                  borderRadius: RADIUS.xl,
                  border: `3px solid ${p.highlight ? LIGHT.primary : LIGHT.line}`,
                  boxShadow: p.highlight
                    ? '0 16px 40px rgba(0, 113, 227, 0.22)'
                    : '0 8px 24px rgba(0,0,0,0.05)',
                  padding: '28px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transform: p.highlight ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                <div
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: RADIUS.lg,
                    backgroundColor: LIGHT.surface2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 16,
                    marginBottom: 18,
                  }}
                >
                  <Img src={p.img} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 30, fontWeight: 700, color: LIGHT.ink, textAlign: 'center' }}>
                  {p.name}
                </div>
                <div style={{ fontSize: 22, color: LIGHT.muted, marginBottom: 18 }}>Apple · {p.rating}</div>

                <div
                  style={{
                    width: '100%',
                    backgroundColor: LIGHT.primary,
                    borderRadius: RADIUS.pill,
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      backgroundColor: LIGHT.winSoft,
                      color: LIGHT.winInk,
                      fontSize: 16,
                      fontWeight: 800,
                      padding: '4px 12px',
                      borderRadius: RADIUS.pill,
                      letterSpacing: '0.04em',
                    }}
                  >
                    MENOR PREÇO
                  </span>
                  <span style={{ color: '#ffffff', fontSize: 30, fontWeight: 800 }}>{p.price}</span>
                </div>
                <div style={{ fontSize: 18, color: LIGHT.muted, marginTop: 12 }}>Mercado Livre</div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 22,
              backgroundColor: LIGHT.winSoft,
              border: `2px solid ${LIGHT.win}`,
              borderRadius: RADIUS.lg,
              padding: '16px 24px',
              textAlign: 'center',
              fontSize: 28,
              fontWeight: 700,
              color: LIGHT.winInk,
            }}
          >
            iPhone 17 está 41% mais barato · R$ 4.159 de diferença
          </div>
        </div>

        {/* SECTION 2: RESUMO DO CONFRONTO (PLACAR 2 vs 5) */}
        <div
          style={{
            backgroundColor: LIGHT.sectionCompareBg,
            borderTop: `2px solid ${LIGHT.sectionCompareBorder}`,
            borderBottom: `2px solid ${LIGHT.sectionCompareBorder}`,
            padding: '44px 36px',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              borderRadius: RADIUS.pill,
              backgroundColor: LIGHT.primarySoft,
              color: LIGHT.primary,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              marginBottom: 12,
            }}
          >
            ⇄ RESUMO DO CONFRONTO
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, color: LIGHT.ink, letterSpacing: '-0.025em', marginBottom: 26 }}>
            Placar e custo-benefício
          </div>

          <div
            style={{
              backgroundColor: LIGHT.surface,
              borderRadius: RADIUS.xl,
              border: `2px solid ${LIGHT.line}`,
              padding: '32px 28px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 700, color: LIGHT.ink, marginBottom: 20 }}>
              Quem vence em mais atributos
            </div>

            <div
              style={{
                width: '100%',
                height: 54,
                borderRadius: RADIUS.pill,
                backgroundColor: LIGHT.surface2,
                overflow: 'hidden',
                display: 'flex',
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: `${28.6 * barProgress}%`,
                  backgroundColor: LIGHT.primary,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                2
              </div>
              <div
                style={{
                  width: `${71.4 * barProgress}%`,
                  backgroundColor: '#ff7a1a',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                5
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, fontWeight: 600 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: LIGHT.ink }}>
                <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: LIGHT.primary, display: 'inline-block' }} />
                iPhone 17 (2 pts)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: LIGHT.ink }}>
                <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: '#ff7a1a', display: 'inline-block' }} />
                Pro Max (5 pts)
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: DETALHES TÉCNICOS */}
        <div style={{ padding: '44px 36px', backgroundColor: LIGHT.bg }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 40, fontWeight: 800, color: LIGHT.ink, letterSpacing: '-0.02em' }}>
              Detalhes técnicos
            </div>
            <div
              style={{
                padding: '12px 22px',
                borderRadius: RADIUS.pill,
                backgroundColor: diffToggleOn ? LIGHT.primary : LIGHT.surface,
                color: diffToggleOn ? '#ffffff' : LIGHT.ink,
                border: `2px solid ${diffToggleOn ? LIGHT.primary : LIGHT.lineStrong}`,
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {diffToggleOn ? '✓ Só diferenças' : 'Mostrar só diferenças'}
            </div>
          </div>

          <div
            style={{
              backgroundColor: LIGHT.surface,
              borderRadius: RADIUS.xl,
              border: `2px solid ${LIGHT.line}`,
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                backgroundColor: LIGHT.surface2,
                padding: '18px 24px',
                borderBottom: `2px solid ${LIGHT.line}`,
                fontSize: 24,
                fontWeight: 700,
                color: LIGHT.ink,
                textAlign: 'center',
              }}
            >
              <div>iPhone 17</div>
              <div>iPhone 17 Pro Max</div>
            </div>

            {[
              { cat: 'DESEMPENHO', label: 'Memória RAM', a: '8 GB', b: '12 GB', win: 'B', focus: activeRam },
              { cat: 'CÂMERA', label: 'Câmeras traseiras', a: '2 lentes', b: '3 lentes', win: 'B', focus: activeCam },
              { cat: 'BATERIA', label: 'Capacidade', a: '3.692 mAh', b: '4.823 mAh', win: 'B', focus: activeBat },
              { cat: 'TELA', label: 'OLED LTPO · Brilho', a: '120 Hz · 3.000 nits', b: '120 Hz · 3.000 nits', win: 'tie', focus: activeTela },
              { cat: 'DIMENSÕES', label: 'Peso', a: '177 g', b: '233 g', win: 'A', focus: activePeso },
              { cat: 'DIMENSÕES', label: 'Espessura', a: '0,80 cm', b: '0,88 cm', win: 'A', focus: activePeso },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  borderBottom: `1.5px solid ${LIGHT.line}`,
                  backgroundColor: row.focus ? '#f0f7ff' : LIGHT.surface,
                  transform: row.focus ? 'scale(1.015)' : 'scale(1)',
                  padding: '16px 20px',
                }}
              >
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: row.focus ? LIGHT.primary : LIGHT.muted,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    textAlign: 'center',
                    marginBottom: 10,
                  }}
                >
                  {row.cat} · {row.label}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  {[
                    { val: row.a, isWin: row.win === 'A' },
                    { val: row.b, isWin: row.win === 'B' },
                  ].map((c, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '16px 14px',
                        borderRadius: RADIUS.md,
                        backgroundColor: c.isWin ? LIGHT.winSoft : LIGHT.surface2,
                        border: `2px solid ${c.isWin ? LIGHT.win : row.win === 'tie' && row.focus ? LIGHT.primary : LIGHT.line}`,
                        color: c.isWin ? LIGHT.winInk : LIGHT.ink,
                        fontSize: 26,
                        fontWeight: c.isWin || row.focus ? 800 : 600,
                        textAlign: 'center',
                      }}
                    >
                      {c.isWin ? `✓ ${c.val}` : c.val}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 4: CUSTO-BENEFÍCIO & VEREDITO */}
        <div style={{ padding: '24px 36px 240px 36px', backgroundColor: LIGHT.sectionCompareBg }}>
          <div
            style={{
              backgroundColor: LIGHT.surface,
              borderRadius: RADIUS.xl,
              border: `2px solid ${LIGHT.line}`,
              padding: '32px 28px',
              marginBottom: 24,
            }}
          >
            <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink, marginBottom: 20 }}>
              Nota de Custo-benefício
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <div
                style={{
                  backgroundColor: LIGHT.primarySoft,
                  border: `3px solid ${LIGHT.primary}`,
                  borderRadius: RADIUS.lg,
                  padding: '24px 16px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 700, color: LIGHT.ink, marginBottom: 6 }}>iPhone 17</div>
                <div style={{ fontSize: 66, fontWeight: 800, color: LIGHT.primary, lineHeight: 1 }}>
                  9,3<span style={{ fontSize: 30, color: LIGHT.muted }}>/10</span>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: LIGHT.surface2,
                  border: `2px solid ${LIGHT.line}`,
                  borderRadius: RADIUS.lg,
                  padding: '24px 16px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 700, color: LIGHT.ink, marginBottom: 6 }}>Pro Max</div>
                <div style={{ fontSize: 66, fontWeight: 800, color: LIGHT.ink, lineHeight: 1 }}>
                  6,2<span style={{ fontSize: 30, color: LIGHT.muted }}>/10</span>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#e6e8ee',
              border: `2.5px solid ${LIGHT.primary}`,
              borderRadius: RADIUS.xl,
              padding: '30px 28px',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: LIGHT.primary, marginBottom: 8 }}>
              Qual escolher?
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.15, marginBottom: 16 }}>
              Apple iPhone 17 é a escolha mais equilibrada
            </div>
            <div style={{ fontSize: 25, color: LIGHT.ink2, lineHeight: 1.45 }}>
              • Lidera em custo-benefício (9,3 contra 6,2)<br />
              • Pro Max vence em 5 de 7 especificações<br />
              • iPhone 17 está 41% mais barato (- R$ 4.159)
            </div>
          </div>
        </div>
      </div>

      {/* OPENING HOOK WITH CREATOR AVATAR (0s - 7.6s) */}
      {hookOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(11, 74, 148, 0.985)',
            opacity: hookOpacity,
            zIndex: 45,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '185px 48px 320px 48px',
          }}
        >
          <div
            style={{
              transform: `scale(${hookScale})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
            }}
          >
            {/* Creator Hero Portrait / AI Video */}
            <div
              style={{
                width: 340,
                height: 340,
                borderRadius: 999,
                padding: 8,
                background: 'linear-gradient(135deg, #4da3ff, #ffffff)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
                marginBottom: 26,
              }}
            >
              <div style={{ width: '100%', height: '100%', borderRadius: 999, overflow: 'hidden' }}>
                <AvatarVisual mode={avatarMode} />
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#ff3b30',
                color: '#ffffff',
                padding: '10px 26px',
                borderRadius: RADIUS.pill,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: '0.03em',
                marginBottom: 20,
                boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
              }}
            >
              + R$ 4.159 DE DIFERENÇA
            </div>

            <div
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: '#ffffff',
                textAlign: 'center',
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                marginBottom: 28,
              }}
            >
              Vale pagar tudo isso a mais pelo Pro Max?
            </div>

            <div
              style={{
                width: '100%',
                backgroundColor: '#ffffff',
                borderRadius: RADIUS.xl,
                padding: '24px 24px',
                display: 'grid',
                gridTemplateColumns: '1fr auto 1fr',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Img
                  src={staticFile('iphone17/iphone17.webp')}
                  style={{ width: 175, height: 175, objectFit: 'contain', marginBottom: 10 }}
                />
                <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.ink }}>iPhone 17</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.win, marginTop: 2 }}>R$ 5.909</div>
              </div>

              <div
                style={{
                  backgroundColor: LIGHT.surface2,
                  color: LIGHT.muted,
                  fontSize: 28,
                  fontWeight: 800,
                  padding: '10px 16px',
                  borderRadius: RADIUS.pill,
                }}
              >
                vs
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Img
                  src={staticFile('iphone17/iphone17_promax.webp')}
                  style={{ width: 175, height: 175, objectFit: 'contain', marginBottom: 10 }}
                />
                <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.ink }}>17 Pro Max</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: LIGHT.danger, marginTop: 2 }}>R$ 10.069</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FINAL CTA SCREEN WITH CREATOR AVATAR (37.9s -> END) */}
      {ctaOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: LIGHT.heroBg,
            opacity: ctaOpacity,
            zIndex: 55,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '140px 64px 320px 64px',
          }}
        >
          <div
            style={{
              transform: `scale(${ctaScale})`,
              backgroundColor: '#ffffff',
              borderRadius: RADIUS.xl,
              padding: '44px 44px 52px 44px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 28px 70px rgba(0,0,0,0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 210,
                height: 210,
                borderRadius: 999,
                padding: 6,
                background: 'linear-gradient(135deg, #0071e3, #4da3ff)',
                marginBottom: 24,
                boxShadow: '0 14px 34px rgba(0, 113, 227, 0.28)',
              }}
            >
              <div style={{ width: '100%', height: '100%', borderRadius: 999, overflow: 'hidden' }}>
                <AvatarVisual mode={avatarMode} />
              </div>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 12,
                  backgroundColor: '#181b22',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 22,
                }}
              >
                vs
              </div>
              <span style={{ fontSize: 40, fontWeight: 800, color: LIGHT.ink, letterSpacing: '-0.03em' }}>
                Comparadois
              </span>
            </div>

            <div
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: LIGHT.ink,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                marginBottom: 18,
              }}
            >
              Compare dois produtos. Escolha com clareza.
            </div>

            <div style={{ fontSize: 26, color: LIGHT.muted, marginBottom: 32, lineHeight: 1.4 }}>
              Celulares, notebooks, TVs e mais de 50 categorias lado a lado.
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                backgroundColor: LIGHT.dockBg,
                padding: '22px 38px',
                borderRadius: RADIUS.pill,
                boxShadow: '0 16px 36px rgba(0,0,0,0.25)',
              }}
            >
              <span style={{ color: LIGHT.dockInk, fontSize: 30, fontWeight: 600 }}>Acesse:</span>
              <span
                style={{
                  backgroundColor: LIGHT.dockCta,
                  color: '#ffffff',
                  padding: '10px 26px',
                  borderRadius: RADIUS.pill,
                  fontSize: 32,
                  fontWeight: 800,
                }}
              >
                comparadois.com.br
              </span>
            </div>
          </div>
        </div>
      )}

      <FloatingCreatorBubble mode={avatarMode} visible={showBubble} />
      <TouchCursor x={cursorX} y={cursorY} tapFrame={tapFrame} visible={cursorVisible} />
      <SyncedCaptions />
    </AbsoluteFill>
  );
};
