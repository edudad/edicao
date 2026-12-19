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
import voiceWordsData from '../public/tutorial_alerta_macbook/voice_full.words.json';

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
  const scale = isTapping ? interpolate(tapProgress, [0, 0.3, 1], [1, 0.76, 1]) : 1;
  const rippleScale = isTapping ? interpolate(tapProgress, [0, 1], [0.6, 2.4]) : 0;
  const rippleOpacity = isTapping ? interpolate(tapProgress, [0, 0.2, 1], [0, 0.6, 0]) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 85,
      }}
    >
      {isTapping && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 68,
            height: 68,
            borderRadius: 999,
            border: `4px solid ${LIGHT.primary}`,
            transform: `translate(-50%, -50%) scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 999,
          backgroundColor: 'rgba(0, 113, 227, 0.25)',
          border: '4px solid #ffffff',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};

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
 * 100% FULL-SCREEN CLEAN VECTOR HOOK (0s -> 9.80s)
 */
const VectorTutorialHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 15, stiffness: 130 } });
  const badgePop = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 12, stiffness: 150 } });
  const stepPop = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 14, stiffness: 140 } });
  const floatY = Math.sin(frame / 14) * 9;
  const bellTilt = Math.sin(frame / 5) * 10;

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
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <circle cx="150" cy="290" r="220" fill="#0071e3" opacity="0.22" />
        <circle cx="940" cy="1610" r="270" fill="#0071e3" opacity="0.24" />
        <rect x="60" y="140" width="960" height="1640" rx="56" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="3" />
      </svg>

      {/* Brand Pill */}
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
        <span style={{ fontSize: 28, fontWeight: 800, color: LIGHT.ink }}>Comparadois · Dica</span>
      </div>

      {/* Main Clean Solid White Card */}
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
          Pare de dar F5 esperando promoção!
        </div>

        {/* Clean Vector Illustration: Laptop + Heart + Ringing Bell + Crossed F5 */}
        <svg width="860" height="340" viewBox="0 0 860 340">
          <rect x="0" y="0" width="860" height="340" rx="30" fill="#edf3fc" />

          {/* Left: Crossed F5 Key */}
          <g transform="translate(70, 96)">
            <rect x="0" y="0" width="144" height="144" rx="28" fill="#ffffff" stroke="#d9e4f5" strokeWidth="4" />
            <text x="72" y="92" textAnchor="middle" fill="#5e6573" fontSize="54" fontWeight="800" fontFamily="Inter, sans-serif">
              F5
            </text>
            <line x1="22" y1="22" x2="122" y2="122" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" />
            <line x1="122" y1="22" x2="22" y2="122" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" />
          </g>

          {/* Center: Clean Vector MacBook */}
          <g transform={`translate(284, ${66 + floatY})`}>
            <rect x="20" y="0" width="252" height="168" rx="20" fill="#181b22" />
            <rect x="30" y="10" width="232" height="148" rx="12" fill="#0071e3" />
            <text x="146" y="72" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif">
              MacBook Air M3
            </text>
            <rect x="60" y="92" width="172" height="44" rx="14" fill="#1d9b4a" />
            <text x="146" y="122" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif">
              ↓ R$ 6.567
            </text>
            <path d="M 0 172 L 292 172 L 278 194 L 14 194 Z" fill="#334155" />
          </g>

          {/* Right: Heart + Bell Badges */}
          <g transform="translate(650, 54)">
            {/* Heart Card */}
            <rect x="0" y="0" width="140" height="106" rx="24" fill="#ffffff" stroke="#0071e3" strokeWidth="4" />
            <path
              d="M70 76 C70 76 42 58 42 40 C42 30 50 24 58 24 C64 24 68 28 70 32 C72 28 76 24 82 24 C90 24 98 30 98 40 C98 58 70 76 70 76 Z"
              fill="#ef4444"
            />
            {/* Bell Card */}
            <g transform={`translate(70, 180) rotate(${bellTilt}) translate(-70, -53)`}>
              <rect x="0" y="0" width="140" height="106" rx="24" fill="#1d9b4a" />
              <path
                d="M70 22 C54 22 46 34 46 48 L46 62 L38 72 L102 72 L94 62 L94 48 C94 34 86 22 70 22 Z"
                fill="#ffffff"
              />
              <circle cx="70" cy="80" r="8" fill="#ffffff" />
            </g>
          </g>
        </svg>

        <div
          style={{
            transform: `scale(${badgePop})`,
            backgroundColor: LIGHT.primary,
            color: '#ffffff',
            borderRadius: 24,
            padding: '20px 32px',
            width: '100%',
            textAlign: 'center',
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          2 recursos grátis em 30 segundos
        </div>

        <div
          style={{
            opacity: stepPop,
            transform: `translateY(${interpolate(stepPop, [0, 1], [16, 0])}px)`,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            width: '100%',
          }}
        >
          <div style={{ backgroundColor: '#edf3fc', border: `2px solid ${LIGHT.primary}`, borderRadius: 20, padding: '16px 20px', textAlign: 'center', fontSize: 24, fontWeight: 800, color: LIGHT.primary }}>
            1. Favoritar ♥
          </div>
          <div style={{ backgroundColor: '#eaf8ef', border: `2px solid ${LIGHT.win}`, borderRadius: 20, padding: '16px 20px', textAlign: 'center', fontSize: 24, fontWeight: 800, color: LIGHT.winInk }}>
            2. Alerta de Preço 🔔
          </div>
        </div>
      </div>
    </div>
  );
};

export const ShortsTutorialAlertaPreco: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Hook ends at 9.80s (frame 294)
  const HOOK_END = 294;
  const TRANS_DUR = 14;

  const splitProgress = interpolate(frame, [HOOK_END, HOOK_END + TRANS_DUR], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const hookOverlayOpacity = interpolate(splitProgress, [0, 0.75], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const captionTopPx = interpolate(splitProgress, [0, 1], [1480, 1240]);

  // Interactive states synced to voice_full.words.json:
  // Tap "Favoritar" at 19.6s (frame 588)
  const isFavorited = frame >= 594;
  // Scroll down to "Vale comprar agora?" at 24.7s -> 26.2s (frames 741 -> 786)
  const scrollY = interpolate(frame, [0, 740, 786, 1342], [0, 0, 310, 310], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  // Typing "6567" from 31.4s -> 34.0s (frames 942 -> 1020)
  const typedChars = Math.floor(
    interpolate(frame, [942, 1015], [0, 4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  );
  const inputDisplay = '6567'.slice(0, Math.max(0, typedChars));
  // Tap "Criar alerta" at 36.4s (frame 1092)
  const alertCreated = frame >= 1098;

  // TouchCursor choreography
  const cursorVisible = (frame >= 530 && frame <= 660) || (frame >= 920 && frame <= 1160);
  const cursorX =
    frame < 700
      ? interpolate(frame, [530, 582], [720, 175], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : interpolate(frame, [920, 960, 1050, 1088], [760, 460, 460, 845], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const cursorY =
    frame < 700
      ? interpolate(frame, [530, 582], [680, 455], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : interpolate(frame, [920, 960, 1050, 1088], [780, 695, 695, 695], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const tapFrame =
    frame >= 580 && frame <= 620 ? 588 : frame >= 1085 && frame <= 1125 ? 1092 : undefined;

  // Bottom 35% Clean Vector B-Roll scene:
  // 0: Favoritar (9.8s -> 24.5s)
  // 1: Alerta de queda de preço + gráfico (24.5s -> 38.0s)
  // 2: Painel da conta + CTA pergunta (38.0s -> 44.73s)
  const brollScene = t < 24.5 ? 0 : t < 38.0 ? 1 : 2;
  const brollStarts = [9.8, 24.5, 38.0];
  const localT = Math.max(0, t - brollStarts[brollScene]);
  const brollFade = interpolate(localT, [0, 0.25], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1117', fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('tutorial_alerta_macbook/voice_full.mp3')} />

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
        {/* TOP 65%: COMPARADOIS REAL PRODUCT & ALERT UI */}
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
              }}
            >
              🔒 comparadois.com.br/notebook/apple-macbook-air-13-m3
            </div>
          </div>

          {/* Scrollable Product & Alert Page */}
          <div style={{ position: 'relative', height: 'calc(100% - 92px)', overflow: 'hidden' }}>
            <div style={{ transform: `translateY(${-scrollY}px)` }}>
              {/* SECTION 1: HERO PRODUCT CARD WITH FAVORITAR BUTTON */}
              <div style={{ backgroundColor: LIGHT.heroBg, padding: '24px 26px 28px 26px' }}>
                <div style={{ color: '#bfdbfe', fontSize: 17, fontWeight: 600, marginBottom: 10 }}>
                  Início / Notebooks / Apple MacBook Air 13 M3
                </div>
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 28,
                    padding: '24px',
                    boxShadow: '0 14px 32px rgba(0,0,0,0.18)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 20 }}>
                    <Img
                      src={staticFile('tutorial_alerta_macbook/macbook_air_m3.webp')}
                      style={{ width: 200, height: 170, objectFit: 'contain', flexShrink: 0 }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: LIGHT.primary, marginBottom: 4 }}>
                        Apple · 16 GB RAM · 256 GB SSD · 18 h bateria
                      </div>
                      <div style={{ fontSize: 32, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.1, marginBottom: 10 }}>
                        Apple MacBook Air 13 M3
                      </div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, backgroundColor: LIGHT.winSoft, padding: '6px 14px', borderRadius: RADIUS.pill, marginBottom: 6 }}>
                        <span style={{ fontSize: 16, fontWeight: 800, color: LIGHT.winInk }}>MENOR PREÇO · Mercado Livre</span>
                      </div>
                      <div style={{ fontSize: 40, fontWeight: 800, color: LIGHT.primary, lineHeight: 1.05 }}>
                        R$ 7.297,00
                      </div>
                    </div>
                  </div>

                  {/* Action Row: FAVORITAR + Share */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      borderTop: `2px solid ${LIGHT.line}`,
                      paddingTop: 18,
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '14px 26px',
                        borderRadius: RADIUS.pill,
                        backgroundColor: isFavorited ? '#fee2e2' : LIGHT.surface2,
                        border: `2.5px solid ${isFavorited ? '#ef4444' : LIGHT.primary}`,
                        color: isFavorited ? '#b91c1c' : LIGHT.ink,
                        fontSize: 22,
                        fontWeight: 800,
                      }}
                    >
                      <span style={{ fontSize: 26, color: isFavorited ? '#ef4444' : LIGHT.primary }}>
                        {isFavorited ? '♥' : '♡'}
                      </span>
                      {isFavorited ? 'Favoritado' : 'Favoritar'}
                    </div>

                    <div
                      style={{
                        padding: '14px 22px',
                        borderRadius: RADIUS.pill,
                        backgroundColor: LIGHT.surface2,
                        border: `1.5px solid ${LIGHT.line}`,
                        color: LIGHT.muted,
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      Compartilhar no WhatsApp
                    </div>

                    {isFavorited && (
                      <div
                        style={{
                          marginLeft: 'auto',
                          backgroundColor: LIGHT.winSoft,
                          color: LIGHT.winInk,
                          border: `2px solid ${LIGHT.win}`,
                          padding: '10px 18px',
                          borderRadius: RADIUS.pill,
                          fontSize: 19,
                          fontWeight: 800,
                        }}
                      >
                        ✓ Salvo na sua conta!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 2: VALE COMPRAR AGORA? — HISTÓRICO & ALERTA DE QUEDA DE PREÇO */}
              <div style={{ padding: '24px 26px 120px 26px', backgroundColor: LIGHT.bg }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: LIGHT.primary, letterSpacing: '0.06em', marginBottom: 4 }}>
                  VALE COMPRAR AGORA?
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, color: LIGHT.ink, marginBottom: 18 }}>
                  Análise de preço e alertas
                </div>

                {/* Histórico de preços card */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 26,
                    border: `2px solid ${LIGHT.line}`,
                    padding: '22px 24px',
                    marginBottom: 18,
                  }}
                >
                  <div style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink, marginBottom: 14 }}>
                    Histórico de preços
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                    {[
                      ['Menor recente', 'R$ 7.297,00'],
                      ['Média recente', 'R$ 7.297,00'],
                      ['Menor oferta hoje', 'R$ 7.297,00'],
                    ].map(([lbl, val], i) => (
                      <div key={i} style={{ backgroundColor: LIGHT.surface2, borderRadius: 16, padding: '14px 16px', border: `1.5px solid ${LIGHT.line}` }}>
                        <div style={{ fontSize: 17, fontWeight: 700, color: LIGHT.muted, marginBottom: 4 }}>{lbl}</div>
                        <div style={{ fontSize: 24, fontWeight: 800, color: i === 2 ? LIGHT.primary : LIGHT.ink }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Alerta de queda de preço card */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 26,
                    border: `3px solid ${alertCreated ? LIGHT.win : LIGHT.primary}`,
                    padding: '26px 24px',
                    boxShadow: '0 14px 32px rgba(0, 113, 227, 0.12)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: LIGHT.ink }}>
                      🔔 Alerta de queda de preço
                    </div>
                    {alertCreated && (
                      <div style={{ backgroundColor: LIGHT.win, color: '#ffffff', padding: '6px 16px', borderRadius: RADIUS.pill, fontSize: 18, fontWeight: 800 }}>
                        ATIVO NO PAINEL
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: 21, color: LIGHT.muted, fontWeight: 600, marginBottom: 20 }}>
                    Defina quanto quer pagar e acompanhe no seu painel da conta.
                  </div>

                  <div style={{ fontSize: 19, fontWeight: 700, color: LIGHT.ink2, marginBottom: 8 }}>
                    Avisar se baixar de (R$)
                  </div>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <div
                      style={{
                        flex: 1,
                        height: 68,
                        borderRadius: 18,
                        border: `2.5px solid ${frame >= 940 && !alertCreated ? LIGHT.primary : LIGHT.line}`,
                        backgroundColor: frame >= 940 && !alertCreated ? LIGHT.primarySoft : LIGHT.surface2,
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 22px',
                        fontSize: 32,
                        fontWeight: 800,
                        color: inputDisplay ? LIGHT.ink : LIGHT.muted,
                      }}
                    >
                      {inputDisplay || '6567'}
                      {frame >= 942 && frame <= 1040 && (
                        <span style={{ color: LIGHT.primary, marginLeft: 4 }}>|</span>
                      )}
                    </div>

                    <div
                      style={{
                        height: 68,
                        padding: '0 32px',
                        borderRadius: 18,
                        backgroundColor: alertCreated ? LIGHT.win : LIGHT.primary,
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                        fontWeight: 800,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {alertCreated ? '✓ Alerta criado!' : 'Criar alerta'}
                    </div>
                  </div>

                  {alertCreated && (
                    <div
                      style={{
                        marginTop: 18,
                        backgroundColor: LIGHT.winSoft,
                        border: `2px solid ${LIGHT.win}`,
                        borderRadius: 18,
                        padding: '16px 20px',
                        fontSize: 21,
                        fontWeight: 800,
                        color: LIGHT.winInk,
                      }}
                    >
                      ✓ Monitorando Apple MacBook Air 13 M3 abaixo de R$ 6.567 no painel da sua conta!
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM 35%: CLEAN VECTOR B-ROLLS (SOLID BRAND COLORS) */}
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
          {/* SCENE 0: PASSO 1 — FAVORITAR (Solid #edf3fc bg) */}
          {brollScene === 0 && (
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
                <path
                  d="M105 152 C105 152 48 116 48 80 C48 60 64 48 80 48 C92 48 100 56 105 64 C110 56 118 48 130 48 C146 48 162 60 162 80 C162 116 105 152 105 152 Z"
                  fill={isFavorited ? '#ef4444' : '#0071e3'}
                />
              </svg>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: LIGHT.primary, letterSpacing: '0.04em' }}>
                  PASSO 1 · SALVAR NOS FAVORITOS
                </div>
                <div style={{ fontSize: 38, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.08 }}>
                  Clique em ♡ Favoritar na ficha
                </div>
                <div style={{ fontSize: 24, fontWeight: 600, color: LIGHT.ink2 }}>
                  Fica salvo na sua conta pra acompanhar e comparar depois sem perder o link.
                </div>
              </div>
            </div>
          )}

          {/* SCENE 1: PASSO 2 — GRÁFICO QUEDA DE PREÇO + SINO (Solid #0b4a94 bg) */}
          {brollScene === 1 && (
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
              {/* Clean Vector Falling Price Chart */}
              <svg width="220" height="210" viewBox="0 0 220 210" style={{ flexShrink: 0 }}>
                <rect x="6" y="10" width="208" height="190" rx="34" fill="#ffffff" />
                <polyline
                  points="32,66 86,84 134,76 184,142"
                  fill="none"
                  stroke="#1d9b4a"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="32" cy="66" r="10" fill="#ff7a1a" />
                <circle cx="184" cy="142" r="14" fill="#1d9b4a" />
                <rect x="26" y="158" width="168" height="26" rx="13" fill="#eaf8ef" />
                <text x="110" y="177" textAnchor="middle" fill="#0f5a2a" fontSize="17" fontWeight="800" fontFamily="Inter, sans-serif">
                  META: R$ 6.567
                </text>
              </svg>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ color: '#93c5fd', fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
                  PASSO 2 · ALERTA DE QUEDA DE PREÇO
                </div>
                <div style={{ color: '#ffffff', fontSize: 38, fontWeight: 800, lineHeight: 1.08 }}>
                  Defina quanto quer pagar
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: 16, padding: '12px 18px', fontSize: 22, fontWeight: 800, color: LIGHT.ink }}>
                    Hoje: R$ 7.297
                  </div>
                  <div style={{ backgroundColor: LIGHT.win, borderRadius: 16, padding: '12px 18px', fontSize: 22, fontWeight: 800, color: '#ffffff' }}>
                    Meta: R$ 6.567 ✓
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCENE 2: PAINEL DA CONTA + PERGUNTA CTA (Solid #0b4a94 bg) */}
          {brollScene === 2 && (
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
                <path
                  d="M100 52 C82 52 72 66 72 84 L72 104 L62 118 L138 118 L128 104 L128 84 C128 66 118 52 100 52 Z"
                  fill="#0071e3"
                />
                <circle cx="100" cy="130" r="10" fill="#1d9b4a" />
              </svg>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ color: '#86efac', fontSize: 22, fontWeight: 800, letterSpacing: '0.04em' }}>
                  PAINEL DA CONTA · 100% GRÁTIS
                </div>
                <div style={{ color: '#ffffff', fontSize: 36, fontWeight: 800, lineHeight: 1.08 }}>
                  Compre só quando o preço cair!
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignSelf: 'flex-start',
                    backgroundColor: '#ffffff',
                    color: LIGHT.ink,
                    borderRadius: RADIUS.pill,
                    padding: '12px 24px',
                    fontSize: 23,
                    fontWeight: 800,
                  }}
                >
                  Qual produto você vai colocar no alerta? 👇
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 100% FULL-SCREEN VECTOR HOOK OVERLAY */}
      {hookOverlayOpacity > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, opacity: hookOverlayOpacity, zIndex: 60 }}>
          <VectorTutorialHook />
        </div>
      )}

      <TouchCursor x={cursorX} y={cursorY} tapFrame={tapFrame} visible={cursorVisible} />
      <SyncedCaptions topPx={captionTopPx} />
    </AbsoluteFill>
  );
};
