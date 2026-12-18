import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { LIGHT, RADIUS } from './theme';
import voiceWordsData from '../public/iphone18/voice_full.words.json';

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
          backgroundColor: 'rgba(0, 113, 227, 0.22)',
          border: '4px solid rgba(255, 255, 255, 0.95)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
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
    return t >= first.start - 0.05 && t <= last.end + 0.24;
  });

  if (!activeGroup) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: topPx,
        left: 36,
        right: 36,
        transform: 'translateY(-50%)',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 95,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(24, 27, 34, 0.94)',
          borderRadius: 24,
          padding: '15px 30px',
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 16px',
          boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
          border: '2px solid rgba(255,255,255,0.18)',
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
 * Top 35% Hook B-Roll (0s -> 9.55s)
 */
const HookTopBRoll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 287], [1.0, 1.08], { extrapolateRight: 'clamp' });
  const floatY = Math.sin(frame / 16) * 8;
  const badgePop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 150 } });
  const specPop = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#091426' }}>
      <Img
        src={staticFile('iphone17/broll_smartphones.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`,
          filter: 'brightness(0.42) contrast(1.12) saturate(1.15)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 26% 50%, rgba(0,113,227,0.42) 0%, rgba(8,14,28,0.85) 70%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '34px 44px 56px 44px',
          gap: 28,
        }}
      >
        {/* Left: Product Card */}
        <div
          style={{
            width: 260,
            height: 330,
            borderRadius: 30,
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 18,
            boxShadow: '0 22px 54px rgba(0,0,0,0.55)',
            transform: `translateY(${floatY}px)`,
            flexShrink: 0,
          }}
        >
          <Img
            src={staticFile('iphone18/iphone18_promax.webp')}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>

        {/* Right: Provocative Hook Numbers */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              backgroundColor: LIGHT.primary,
              color: '#ffffff',
              padding: '8px 20px',
              borderRadius: RADIUS.pill,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.04em',
            }}
          >
            NOVO LANÇAMENTO
          </div>

          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            iPhone 18 Pro Max
          </div>

          <div
            style={{
              transform: `scale(${badgePop})`,
              transformOrigin: 'left center',
              backgroundColor: 'rgba(255, 122, 26, 0.2)',
              border: '2px solid #ff7a1a',
              borderRadius: 20,
              padding: '14px 22px',
              display: 'inline-flex',
              alignItems: 'baseline',
              gap: 12,
              alignSelf: 'flex-start',
            }}
          >
            <span style={{ color: '#ffb37a', fontSize: 24, fontWeight: 700 }}>A partir de</span>
            <span style={{ color: '#ffffff', fontSize: 40, fontWeight: 800 }}>R$ 12.609</span>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 12,
              opacity: specPop,
              transform: `translateY(${interpolate(specPop, [0, 1], [14, 0])}px)`,
            }}
          >
            {['Apple A20 Pro', '5.567 mAh', '60 W'].map((tag, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  border: '1.5px solid rgba(255,255,255,0.25)',
                  borderRadius: 14,
                  padding: '8px 14px',
                  color: '#dbeafe',
                  fontSize: 21,
                  fontWeight: 700,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Bottom 35% Contextual B-Roll Panel (9.55s -> 53.1s)
 */
const ContextualBRollPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene timings matching exact voice_full.words.json
  // 0: Chip A20 Pro (9.58s -> 20.80s)
  // 1: Bateria 5.567 mAh + 60W (20.80s -> 30.20s)
  // 2: Câmeras 48MP + 18MP + 4K 120fps (30.20s -> 38.00s)
  // 3: Tela 6,9" OLED + Wi-Fi 7 + BT 6.0 (38.00s -> 46.00s)
  // 4: Preço R$ 12.609 vs 17 Pro Max R$ 9.815 (46.00s -> 52.77s)
  const scene = t < 20.8 ? 0 : t < 30.2 ? 1 : t < 38.0 ? 2 : t < 46.0 ? 3 : 4;
  const sceneStarts = [9.58, 20.8, 30.2, 38.0, 46.0];
  const localT = Math.max(0, t - sceneStarts[scene]);
  const localFrame = Math.floor(localT * fps);
  const fade = interpolate(localT, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0b1220' }}>
      {/* SCENE 0: APPLE A20 PRO + ANTUTU 2.92M + 12GB RAM + iOS 27 */}
      {scene === 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            background:
              'radial-gradient(circle at 24% 48%, #1d4ed8 0%, #0b1630 58%, #070b14 100%)',
            padding: '54px 42px 34px 42px',
            display: 'flex',
            alignItems: 'center',
            gap: 32,
          }}
        >
          {/* Animated Silicon Chip */}
          <div
            style={{
              width: 240,
              height: 240,
              borderRadius: 42,
              background: 'linear-gradient(145deg, #1f2937 0%, #0b1220 100%)',
              border: '3px solid #38bdf8',
              boxShadow: `0 0 ${34 + Math.sin(localFrame / 6) * 14}px rgba(56,189,248,0.45)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <div style={{ color: '#93c5fd', fontSize: 20, fontWeight: 700, letterSpacing: '0.12em' }}>
              APPLE SILICON
            </div>
            <div style={{ color: '#ffffff', fontSize: 56, fontWeight: 800, lineHeight: 1.05 }}>
              A20
            </div>
            <div
              style={{
                backgroundColor: LIGHT.primary,
                color: '#ffffff',
                padding: '4px 18px',
                borderRadius: RADIUS.pill,
                fontSize: 24,
                fontWeight: 800,
                marginTop: 6,
              }}
            >
              PRO
            </div>
          </div>

          {/* Right metrics */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ color: '#93c5fd', fontSize: 22, fontWeight: 800, letterSpacing: '0.06em' }}>
              POTÊNCIA DE NOVA GERAÇÃO
            </div>
            <div style={{ color: '#ffffff', fontSize: 44, fontWeight: 800, lineHeight: 1.08 }}>
              4,93 GHz · 2,92M AnTuTu
            </div>
            <div
              style={{
                height: 18,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.14)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${interpolate(localT, [0.4, 3.5], [15, 96], { extrapolateRight: 'clamp' })}%`,
                  background: 'linear-gradient(90deg, #0071e3, #38bdf8)',
                  borderRadius: 999,
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
              {['12 GB RAM', 'iOS 27', 'Geekbench 12.650'].map((tag, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.12)',
                    border: '1.5px solid rgba(255,255,255,0.24)',
                    borderRadius: 14,
                    padding: '8px 16px',
                    color: '#ffffff',
                    fontSize: 21,
                    fontWeight: 700,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SCENE 1: BATERIA 5.567 mAh + 60 W */}
      {scene === 1 && (
        <div style={{ position: 'absolute', inset: 0, opacity: fade }}>
          <Img
            src={staticFile('iphone17/broll_battery.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(localT, [0, 9.5], [1.02, 1.12])})`,
              filter: 'brightness(0.48) contrast(1.1)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(8,14,24,0.82) 0%, rgba(8,14,24,0.35) 45%, rgba(8,14,24,0.88) 100%)',
              padding: '54px 44px 36px 44px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#4ade80', fontSize: 22, fontWeight: 800, letterSpacing: '0.06em' }}>
                  MAIOR SALTO DE AUTONOMIA
                </div>
                <div style={{ color: '#ffffff', fontSize: 56, fontWeight: 800, lineHeight: 1.05 }}>
                  5.567 mAh
                </div>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(29, 155, 74, 0.25)',
                  border: '2.5px solid #4ade80',
                  borderRadius: 22,
                  padding: '16px 26px',
                  textAlign: 'center',
                }}
              >
                <div style={{ color: '#bbf7d0', fontSize: 20, fontWeight: 700 }}>RECARGA RÁPIDA</div>
                <div style={{ color: '#ffffff', fontSize: 44, fontWeight: 800 }}>⚡ 60 W</div>
              </div>
            </div>
            <div
              style={{
                height: 22,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.16)',
                overflow: 'hidden',
                border: '1.5px solid rgba(255,255,255,0.22)',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${interpolate(localT, [0.3, 4.5], [18, 98], { extrapolateRight: 'clamp' })}%`,
                  background: 'linear-gradient(90deg, #1d9b4a, #4ade80)',
                  borderRadius: 999,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* SCENE 2: CÂMERAS 3x 48MP + 18MP FRONTAL + 4K 120 FPS */}
      {scene === 2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            background: 'radial-gradient(circle at 75% 45%, #1e293b 0%, #090d16 70%)',
            padding: '54px 44px 36px 44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 28,
          }}
        >
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              style={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                alignItems: 'center',
                gap: 10,
                backgroundColor: 'rgba(239, 68, 68, 0.22)',
                border: '2px solid #ef4444',
                padding: '6px 18px',
                borderRadius: RADIUS.pill,
                color: '#fca5a5',
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              ● REC · 4K 120 FPS
            </div>
            <div style={{ color: '#ffffff', fontSize: 46, fontWeight: 800, lineHeight: 1.08 }}>
              3 Câmeras · 48 MP
            </div>
            <div style={{ color: '#cbd5e1', fontSize: 26, fontWeight: 600 }}>
              Frontal de 18 MP + câmera lenta cinematográfica em 4K a 120 quadros/s.
            </div>
          </div>

          {/* Stylized Triple Lens Module */}
          <div
            style={{
              width: 240,
              height: 240,
              borderRadius: 46,
              backgroundColor: '#111827',
              border: '3px solid rgba(255,255,255,0.22)',
              position: 'relative',
              flexShrink: 0,
              boxShadow: '0 22px 50px rgba(0,0,0,0.6)',
              transform: `scale(${interpolate(localT, [0, 7.5], [0.96, 1.05])})`,
            }}
          >
            {[
              { top: 28, left: 28 },
              { top: 122, left: 28 },
              { top: 75, left: 122 },
            ].map((pos, idx) => (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  top: pos.top,
                  left: pos.left,
                  width: 86,
                  height: 86,
                  borderRadius: 999,
                  background: 'radial-gradient(circle at 35% 35%, #38bdf8 0%, #1e3a8a 26%, #020617 70%)',
                  border: '6px solid #334155',
                  boxShadow: 'inset 0 0 18px rgba(56,189,248,0.4)',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* SCENE 3: TELA 6,9" OLED 120 Hz + 3.000 NITS + WI-FI 7 + BT 6.0 */}
      {scene === 3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            background: 'linear-gradient(135deg, #0b4a94 0%, #0071e3 52%, #091426 100%)',
            padding: '54px 44px 36px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 18,
          }}
        >
          <div style={{ color: '#bfdbfe', fontSize: 22, fontWeight: 800, letterSpacing: '0.06em' }}>
            SUPER RETINA XDR · CONECTIVIDADE
          </div>
          <div style={{ color: '#ffffff', fontSize: 50, fontWeight: 800, lineHeight: 1.06 }}>
            6,9" OLED · 120 Hz · 3.000 nits
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            {[
              { title: 'Wi-Fi 7', sub: 'Ultra velocidade' },
              { title: 'Bluetooth 6.0', sub: 'Nova geração' },
              { title: 'IP68', sub: 'Água e poeira' },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(9, 20, 38, 0.55)',
                  border: '2px solid rgba(255,255,255,0.28)',
                  borderRadius: 22,
                  padding: '16px 18px',
                }}
              >
                <div style={{ color: '#ffffff', fontSize: 30, fontWeight: 800 }}>{item.title}</div>
                <div style={{ color: '#bfdbfe', fontSize: 20, fontWeight: 600 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SCENE 4: PREÇO R$ 12.609 VS 17 PRO MAX R$ 9.815 */}
      {scene === 4 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: fade,
            background: 'linear-gradient(135deg, #181b22 0%, #0b4a94 100%)',
            padding: '54px 44px 36px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 18,
          }}
        >
          <div style={{ color: '#ffb37a', fontSize: 22, fontWeight: 800, letterSpacing: '0.06em' }}>
            RAIO-X DO PREÇO HOJE
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div
              style={{
                backgroundColor: 'rgba(255, 122, 26, 0.18)',
                border: '2.5px solid #ff7a1a',
                borderRadius: 24,
                padding: '18px 22px',
              }}
            >
              <div style={{ color: '#fed7aa', fontSize: 22, fontWeight: 700 }}>iPhone 18 Pro Max</div>
              <div style={{ color: '#ffffff', fontSize: 42, fontWeight: 800 }}>R$ 12.609</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '2px solid rgba(255,255,255,0.25)',
                borderRadius: 24,
                padding: '18px 22px',
              }}
            >
              <div style={{ color: '#cbd5e1', fontSize: 22, fontWeight: 700 }}>iPhone 17 Pro Max</div>
              <div style={{ color: '#ffffff', fontSize: 42, fontWeight: 800 }}>R$ 9.815</div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderRadius: RADIUS.pill,
              padding: '12px 24px',
              textAlign: 'center',
              color: '#ffffff',
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            Diferença de + R$ 2.793 entre as gerações
          </div>
        </div>
      )}
    </div>
  );
};

export const ShortsIphone18ProMax: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hook ends at 9.57s -> frame 287 (clean uncut take ending at "técnica." + 0.26s breath)
  const HOOK_END = 287;
  const FLIP_DUR = 12;

  const flipProgress = interpolate(frame, [HOOK_END, HOOK_END + FLIP_DUR], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // 35/65 during Hook -> 65/35 during Body
  const topHeight = interpolate(flipProgress, [0, 1], [634, 1190]);
  const bottomHeight = interpolate(flipProgress, [0, 1], [1190, 634]);
  const hookContentOpacity = interpolate(flipProgress, [0, 0.7], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const seamTopPx = interpolate(flipProgress, [0, 1], [684, 1240]);

  // Smooth scroll inside the Comparadois iPhone 18 Pro Max product page (clamped to content height!)
  const scrollY = interpolate(
    frame,
    [0, 345, 375, 624, 654, 906, 936, 1140, 1170, 1380, 1410, 1583],
    [0, 0, 260, 260, 660, 660, 980, 980, 1320, 1320, 1620, 1620],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Subtle touch cursor interactions
  const cursorVisible = frame >= 330 && frame <= 1560;
  const cursorX = interpolate(
    frame,
    [330, 380, 650, 930, 1170, 1420],
    [760, 520, 560, 520, 540, 520],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const cursorY = interpolate(
    frame,
    [330, 380, 650, 930, 1170, 1420],
    [540, 580, 560, 580, 540, 680],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const tapFrame =
    frame >= 365 && frame <= 400
      ? 372
      : frame >= 645 && frame <= 680
        ? 652
        : frame >= 1405 && frame <= 1440
          ? 1412
          : undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1117', fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('iphone18/voice_full.mp3')} />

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
        {/* TOP PANEL: 35% HOOK B-ROLL -> 65% COMPARADOIS SITE */}
        <div
          style={{
            height: topHeight,
            borderRadius: 34,
            overflow: 'hidden',
            backgroundColor: LIGHT.bg,
            border: '2px solid rgba(255,255,255,0.14)',
            position: 'relative',
            boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
          }}
        >
          {/* Comparadois Browser Bar */}
          <div
            style={{
              height: 92,
              backgroundColor: 'rgba(255,255,255,0.96)',
              borderBottom: `2px solid ${LIGHT.line}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 26px',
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
              <span style={{ fontSize: 24, fontWeight: 800, color: LIGHT.ink, letterSpacing: '-0.03em' }}>
                Comparadois
              </span>
            </div>
            <div
              style={{
                backgroundColor: LIGHT.surface2,
                border: `1.5px solid ${LIGHT.line}`,
                borderRadius: RADIUS.pill,
                padding: '8px 18px',
                fontSize: 18,
                fontWeight: 600,
                color: LIGHT.muted,
              }}
            >
              🔒 comparadois.com.br/celular/apple-iphone-18-pro-max
            </div>
          </div>

          {/* Scrollable Product Sheet */}
          <div style={{ position: 'relative', height: 'calc(100% - 92px)', overflow: 'hidden' }}>
            <div style={{ transform: `translateY(${-scrollY}px)` }}>
              {/* SECTION 1: HERO CARD */}
              <div style={{ backgroundColor: LIGHT.heroBg, padding: '26px 28px 30px 28px' }}>
                <div style={{ color: '#bfdbfe', fontSize: 18, fontWeight: 600, marginBottom: 10 }}>
                  Início / Celulares / Apple iPhone 18 Pro Max
                </div>
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 28,
                    padding: '24px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                    boxShadow: '0 14px 32px rgba(0,0,0,0.18)',
                  }}
                >
                  <Img
                    src={staticFile('iphone18/iphone18_promax.webp')}
                    style={{ width: 170, height: 210, objectFit: 'contain', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'inline-block',
                        backgroundColor: LIGHT.primarySoft,
                        color: LIGHT.primary,
                        padding: '5px 14px',
                        borderRadius: RADIUS.pill,
                        fontSize: 17,
                        fontWeight: 800,
                        marginBottom: 8,
                      }}
                    >
                      Apple · Lançamento 18/09/2026
                    </div>
                    <div style={{ fontSize: 34, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.1, marginBottom: 10 }}>
                      Apple iPhone 18 Pro Max
                    </div>
                    <div style={{ fontSize: 18, color: LIGHT.muted, marginBottom: 4 }}>
                      Menor preço hoje · Mercado Livre
                    </div>
                    <div style={{ fontSize: 40, fontWeight: 800, color: LIGHT.primary, letterSpacing: '-0.02em' }}>
                      R$ 12.609,03
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: DESEMPENHO */}
              <div style={{ padding: '24px 28px 18px 28px', backgroundColor: LIGHT.bg }}>
                <div
                  style={{
                    backgroundColor: LIGHT.surface,
                    borderRadius: 26,
                    border: `2.5px solid ${LIGHT.primary}`,
                    padding: '24px',
                    boxShadow: '0 10px 26px rgba(0,113,227,0.1)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                    <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink }}>⚡ Desempenho</div>
                    <div
                      style={{
                        backgroundColor: LIGHT.primarySoft,
                        color: LIGHT.primary,
                        padding: '6px 16px',
                        borderRadius: RADIUS.pill,
                        fontSize: 18,
                        fontWeight: 800,
                      }}
                    >
                      NOVO CHIP
                    </div>
                  </div>
                  {[
                    ['Processador', 'Apple A20 Pro (6 núcleos)', true],
                    ['Velocidade máxima', '4,93 GHz', true],
                    ['Benchmark AnTuTu', '2.920.000 pts', true],
                    ['Geekbench (multi-core)', '12.650 pts', false],
                    ['Memória RAM / Armazenamento', '12 GB / 256 GB', false],
                    ['Sistema operacional', 'iOS 27', true],
                  ].map(([k, v, hi], idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '13px 16px',
                        borderRadius: 14,
                        backgroundColor: hi ? LIGHT.primarySoft : LIGHT.surface2,
                        marginBottom: 10,
                        border: `1.5px solid ${hi ? LIGHT.primary : LIGHT.line}`,
                      }}
                    >
                      <span style={{ fontSize: 22, color: LIGHT.ink2, fontWeight: 600 }}>{k as string}</span>
                      <span style={{ fontSize: 23, color: hi ? LIGHT.primary : LIGHT.ink, fontWeight: 800 }}>
                        {v as string}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 3: BATERIA */}
              <div style={{ padding: '12px 28px 18px 28px', backgroundColor: LIGHT.bg }}>
                <div
                  style={{
                    backgroundColor: LIGHT.surface,
                    borderRadius: 26,
                    border: `2.5px solid ${LIGHT.win}`,
                    padding: '24px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink }}>🔋 Bateria</div>
                    <div
                      style={{
                        backgroundColor: LIGHT.winSoft,
                        color: LIGHT.winInk,
                        padding: '6px 16px',
                        borderRadius: RADIUS.pill,
                        fontSize: 18,
                        fontWeight: 800,
                      }}
                    >
                      DESTAQUE
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div
                      style={{
                        backgroundColor: LIGHT.winSoft,
                        border: `2px solid ${LIGHT.win}`,
                        borderRadius: 20,
                        padding: '22px 18px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: 20, color: LIGHT.winInk, fontWeight: 700, marginBottom: 6 }}>
                        Capacidade
                      </div>
                      <div style={{ fontSize: 42, color: LIGHT.winInk, fontWeight: 800 }}>5.567 mAh</div>
                    </div>
                    <div
                      style={{
                        backgroundColor: LIGHT.winSoft,
                        border: `2px solid ${LIGHT.win}`,
                        borderRadius: 20,
                        padding: '22px 18px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: 20, color: LIGHT.winInk, fontWeight: 700, marginBottom: 6 }}>
                        Carregamento rápido
                      </div>
                      <div style={{ fontSize: 42, color: LIGHT.winInk, fontWeight: 800 }}>60 W</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 4: CÂMERA */}
              <div style={{ padding: '12px 28px 18px 28px', backgroundColor: LIGHT.bg }}>
                <div
                  style={{
                    backgroundColor: LIGHT.surface,
                    borderRadius: 26,
                    border: `2px solid ${LIGHT.line}`,
                    padding: '24px',
                  }}
                >
                  <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink, marginBottom: 16 }}>
                    📸 Câmeras & Vídeo
                  </div>
                  {[
                    ['Câmera principal', '48 MP'],
                    ['Câmeras traseiras', '3 lentes'],
                    ['Câmera frontal', '18 MP'],
                    ['Gravação de vídeo', '4K a 120 fps'],
                  ].map(([k, v], idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '13px 16px',
                        borderRadius: 14,
                        backgroundColor: idx === 3 ? LIGHT.primarySoft : LIGHT.surface2,
                        border: `1.5px solid ${idx === 3 ? LIGHT.primary : LIGHT.line}`,
                        marginBottom: 10,
                      }}
                    >
                      <span style={{ fontSize: 22, color: LIGHT.ink2, fontWeight: 600 }}>{k}</span>
                      <span style={{ fontSize: 23, color: idx === 3 ? LIGHT.primary : LIGHT.ink, fontWeight: 800 }}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 5: TELA & CONECTIVIDADE */}
              <div style={{ padding: '12px 28px 18px 28px', backgroundColor: LIGHT.bg }}>
                <div
                  style={{
                    backgroundColor: LIGHT.surface,
                    borderRadius: 26,
                    border: `2px solid ${LIGHT.line}`,
                    padding: '24px',
                  }}
                >
                  <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink, marginBottom: 16 }}>
                    📱 Tela & Conectividade
                  </div>
                  {[
                    ['Tela', '6,9" LTPO OLED (2868×1320)'],
                    ['Taxa / Brilho', '120 Hz · 3.000 nits'],
                    ['Wi-Fi & Bluetooth', 'Wi-Fi 7 · Bluetooth 6.0'],
                    ['Proteção & Peso', 'IP68 · 249 g · 5G + NFC'],
                  ].map(([k, v], idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '13px 16px',
                        borderRadius: 14,
                        backgroundColor: idx === 2 ? LIGHT.primarySoft : LIGHT.surface2,
                        border: `1.5px solid ${idx === 2 ? LIGHT.primary : LIGHT.line}`,
                        marginBottom: 10,
                      }}
                    >
                      <span style={{ fontSize: 22, color: LIGHT.ink2, fontWeight: 600 }}>{k}</span>
                      <span style={{ fontSize: 22, color: idx === 2 ? LIGHT.primary : LIGHT.ink, fontWeight: 800 }}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 6: CONCORRENTES NA MESMA FAIXA */}
              <div style={{ padding: '12px 28px 260px 28px', backgroundColor: LIGHT.sectionCompareBg }}>
                <div
                  style={{
                    backgroundColor: LIGHT.surface,
                    borderRadius: 26,
                    border: `2.5px solid ${LIGHT.primary}`,
                    padding: '24px',
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 700, color: LIGHT.primary, marginBottom: 4 }}>
                    Antes de decidir
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: LIGHT.ink, marginBottom: 16 }}>
                    Principais concorrentes
                  </div>
                  {[
                    ['Apple iPhone 18 Pro Max', 'R$ 12.609,03', 'Atual', true],
                    ['Apple iPhone 18 Pro', 'R$ 11.639,03', '- R$ 970', false],
                    ['Apple iPhone 17 Pro Max', 'R$ 9.815,91', '- R$ 2.793', true],
                    ['Apple iPhone 17', 'R$ 5.828,92', '★ 5,0', false],
                  ].map(([name, price, badge, hi], idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '15px 18px',
                        borderRadius: 16,
                        backgroundColor: idx === 2 ? LIGHT.winSoft : idx === 0 ? LIGHT.primarySoft : LIGHT.surface2,
                        border: `2px solid ${idx === 2 ? LIGHT.win : idx === 0 ? LIGHT.primary : LIGHT.line}`,
                        marginBottom: 10,
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 22, fontWeight: 800, color: LIGHT.ink }}>{name as string}</div>
                        <div style={{ fontSize: 18, fontWeight: 700, color: idx === 2 ? LIGHT.winInk : LIGHT.muted }}>
                          {badge as string}
                        </div>
                      </div>
                      <div style={{ fontSize: 26, fontWeight: 800, color: idx === 2 ? LIGHT.winInk : LIGHT.ink }}>
                        {price as string}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Hook B-Roll Overlay in Top 35% (0s -> 9.55s) */}
          {hookContentOpacity > 0.01 && (
            <div style={{ position: 'absolute', inset: 0, opacity: hookContentOpacity, zIndex: 55 }}>
              <HookTopBRoll />
            </div>
          )}
        </div>

        {/* BOTTOM PANEL: 65% EDUARDO REAL VIDEO (0-9.55s) -> 35% CONTEXTUAL B-ROLLS (9.55s+) */}
        <div
          style={{
            height: bottomHeight,
            borderRadius: 34,
            overflow: 'hidden',
            backgroundColor: '#181b22',
            border: '2px solid rgba(255,255,255,0.14)',
            position: 'relative',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
          }}
        >
          <ContextualBRollPanel />

          {hookContentOpacity > 0.01 && (
            <div style={{ position: 'absolute', inset: 0, opacity: hookContentOpacity }}>
              <OffthreadVideo
                src={staticFile('iphone18/eduardo_real_hook.mp4')}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center center',
                }}
              />
            </div>
          )}
        </div>
      </div>

      <TouchCursor x={cursorX} y={cursorY} tapFrame={tapFrame} visible={cursorVisible} />
      <SyncedCaptions topPx={seamTopPx} />
    </AbsoluteFill>
  );
};
