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
import voiceWordsData from '../public/iphone17/final_full_audio.words.json';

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
    return t >= first.start - 0.05 && t <= last.end + 0.28;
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
          backgroundColor: 'rgba(24, 27, 34, 0.95)',
          border: '2px solid rgba(255, 255, 255, 0.18)',
          borderRadius: 22,
          padding: '15px 28px',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '6px 13px',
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
                fontSize: 45,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: isCurrent ? '#4da3ff' : '#ffffff',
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

/**
 * Dynamic contextual B-Roll reel inside the fixed 35% bottom panel (9.15s -> 38.8s)
 * Synced to exact spoken topics without using any AI Studio credits.
 */
const ContextualBRollPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene 1: 9.15s -> 17.1s (Price difference R$ 5.909 vs R$ 10.069)
  if (t < 17.1) {
    const p = interpolate(t, [9.15, 17.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const zoom = interpolate(p, [0, 1], [1.02, 1.13]);
    const panX = interpolate(p, [0, 1], [12, -18]);
    return (
      <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
        <Img
          src={staticFile('iphone17/broll_smartphones.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translateX(${panX}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(11,11,15,0.22) 0%, rgba(11,11,15,0.78) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 34,
            left: 36,
            right: 36,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#93c5fd', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              DIFERENÇA DE PREÇO
            </div>
            <div style={{ fontSize: 54, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.03em' }}>
              R$ 4.159 mais barato
            </div>
          </div>
          <div
            style={{
              backgroundColor: LIGHT.win,
              color: '#ffffff',
              padding: '12px 24px',
              borderRadius: RADIUS.pill,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            -41%
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Scene 2: 17.1s -> 23.6s (Score 5/7 + 12 GB RAM + 3 Cameras Pro Max)
  if (t < 23.6) {
    const p = interpolate(t, [17.1, 23.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const phoneScale = interpolate(p, [0, 1], [1.0, 1.18]);
    const phoneRotate = interpolate(p, [0, 1], [-4, 3]);
    const showCamBadge = t >= 22.4;
    const showRamBadge = t >= 21.2;
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 30% 45%, #163a70 0%, #0d1320 68%, #090c14 100%)',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '44px 52px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 }}>
          <div
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              padding: '8px 18px',
              borderRadius: RADIUS.pill,
              backgroundColor: 'rgba(255, 122, 26, 0.2)',
              border: '2px solid #ff7a1a',
              color: '#ffb074',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.04em',
            }}
          >
            PRO MAX · 5 DE 7 PONTOS
          </div>
          <div style={{ fontSize: 46, fontWeight: 800, color: '#ffffff', lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            {showCamBadge ? '3 Câmeras + Zoom 5x' : showRamBadge ? '12 GB de RAM + A19 Pro' : 'Mais potência bruta'}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 6 }}>
            <span style={{ padding: '10px 20px', borderRadius: RADIUS.pill, backgroundColor: showRamBadge ? '#0071e3' : 'rgba(255,255,255,0.12)', color: '#ffffff', fontSize: 24, fontWeight: 700 }}>
              12 GB RAM
            </span>
            <span style={{ padding: '10px 20px', borderRadius: RADIUS.pill, backgroundColor: showCamBadge ? '#0071e3' : 'rgba(255,255,255,0.12)', color: '#ffffff', fontSize: 24, fontWeight: 700 }}>
              3 Lentes Pro
            </span>
          </div>
        </div>

        <div style={{ width: 340, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Img
            src={staticFile('iphone17/iphone17_promax.webp')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              transform: `scale(${phoneScale}) rotate(${phoneRotate}deg)`,
              filter: 'drop-shadow(0 24px 40px rgba(0, 113, 227, 0.35))',
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Scene 3: 23.6s -> 27.45s (Battery 4.823 mAh wireless charging B-roll)
  if (t < 27.45) {
    const p = interpolate(t, [23.6, 27.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const zoom = interpolate(p, [0, 1], [1.04, 1.15]);
    const barFill = interpolate(p, [0, 0.7], [0.25, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
    return (
      <AbsoluteFill style={{ backgroundColor: '#0e141c' }}>
        <Img
          src={staticFile('iphone17/broll_battery.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(11,11,15,0.15) 0%, rgba(11,11,15,0.82) 100%)',
          }}
        />
        <div style={{ position: 'absolute', bottom: 34, left: 36, right: 36 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <div style={{ fontSize: 42, fontWeight: 800, color: '#ffffff' }}>⚡ 4.823 mAh</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#86efac' }}>+30% mais bateria no Pro Max</div>
          </div>
          <div style={{ width: '100%', height: 22, borderRadius: RADIUS.pill, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden' }}>
            <div style={{ width: `${barFill * 100}%`, height: '100%', backgroundColor: '#34c759', borderRadius: RADIUS.pill }} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Scene 4: 27.45s -> 34.5s (iPhone 17 OLED 120Hz + Lighter 177g + 41% cheaper)
  if (t < 34.5) {
    const p = interpolate(t, [27.45, 34.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const phoneScale = interpolate(p, [0, 1], [1.0, 1.15]);
    const phoneTilt = interpolate(p, [0, 1], [4, -3]);
    const showLeve = t >= 30.8;
    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(135deg, #0b4a94 0%, #0071e3 55%, #0f294d 100%)',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '44px 52px',
        }}
      >
        <div style={{ width: 320, height: 410, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Img
            src={staticFile('iphone17/iphone17.webp')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              transform: `scale(${phoneScale}) rotate(${phoneTilt}deg)`,
              filter: 'drop-shadow(0 24px 40px rgba(0, 0, 0, 0.35))',
            }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 540 }}>
          <div
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              padding: '8px 18px',
              borderRadius: RADIUS.pill,
              backgroundColor: 'rgba(255,255,255,0.18)',
              color: '#ffffff',
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            IPHONE 17 · DESTAQUE
          </div>
          <div style={{ fontSize: 48, fontWeight: 800, color: '#ffffff', lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            {showLeve ? '177 g na mão e 41% mais barato' : 'Mesma tela OLED de 120 Hz'}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 6 }}>
            <span style={{ padding: '10px 20px', borderRadius: RADIUS.pill, backgroundColor: '#ffffff', color: LIGHT.heroBg, fontSize: 24, fontWeight: 800 }}>
              120 Hz · 3.000 nits
            </span>
            <span style={{ padding: '10px 20px', borderRadius: RADIUS.pill, backgroundColor: LIGHT.win, color: '#ffffff', fontSize: 24, fontWeight: 800 }}>
              ✓ 177 g
            </span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Scene 5: 34.5s -> 38.8s (Cost-Benefit 9.3 vs 6.2)
  const p = interpolate(t, [34.5, 38.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const zoom = interpolate(p, [0, 1], [1.06, 1.15]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <Img
        src={staticFile('iphone17/broll_smartphones.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(11,74,148,0.45) 0%, rgba(11,11,15,0.86) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 36,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: '#93c5fd', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
          VEREDITO DE CUSTO-BENEFÍCIO
        </div>
        <div style={{ fontSize: 74, fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
          9,3 <span style={{ fontSize: 38, color: '#9aa3b2' }}>vs</span> <span style={{ color: '#cbd5e1' }}>6,2</span>
        </div>
        <div
          style={{
            marginTop: 18,
            padding: '10px 26px',
            borderRadius: RADIUS.pill,
            backgroundColor: LIGHT.win,
            color: '#ffffff',
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          ✓ iPhone 17 vence com folga
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ShortsIphone17Broll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Constant 65% / 35% Split-Screen throughout the comparison:
  // 0.00s -> 9.15s: Top 65% Hook Card | Bottom 35% Synced 360p Eduardo Avatar
  // 9.15s -> 38.8s: Top 65% Comparadois Site | Bottom 35% Contextual Tech B-Rolls!
  // 38.8s -> 45.0s: Clean Final CTA Screen
  const HOOK_END = 9.15;
  const isHook = t < HOOK_END;
  const isCta = t >= 38.8;

  const hookOverlayOpacity = interpolate(t, [HOOK_END - 0.12, HOOK_END + 0.25], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const hookScale = spring({ frame, fps, config: { damping: 180, stiffness: 200 } });

  // Scroll choreography inside the 65% top site panel (height: 1190px)
  const scrollY = interpolate(
    t,
    [9.1, 9.7, 16.6, 17.4, 20.9, 21.6, 27.1, 27.9, 34.0, 34.8, 38.8],
    [0, -70, -70, -780, -780, -1330, -1330, -1660, -1660, -2140, -2140],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) }
  );

  const barProgress = interpolate(t, [17.2, 18.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const diffToggleOn = t >= 21.3;

  const ctaOpacity = interpolate(t, [38.75, 39.25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaScale = spring({
    frame: Math.max(0, frame - Math.round(38.8 * fps)),
    fps,
    config: { damping: 180, stiffness: 200 },
  });

  // Animated touch cursor choreography
  let cursorVisible = false;
  let cursorX = 540;
  let cursorY = 740;
  let tapFrame: number | undefined = undefined;

  if (t >= 9.9 && t <= 14.0) {
    cursorVisible = true;
    cursorX = interpolate(t, [9.9, 10.5], [540, 290], { extrapolateRight: 'clamp' });
    cursorY = interpolate(t, [9.9, 10.5], [880, 740], { extrapolateRight: 'clamp' });
    tapFrame = Math.round(10.6 * fps);
  } else if (t > 14.0 && t <= 16.5) {
    cursorVisible = true;
    cursorX = interpolate(t, [14.0, 14.5], [290, 770], { extrapolateRight: 'clamp' });
    cursorY = 740;
    tapFrame = Math.round(14.7 * fps);
  } else if (t >= 20.6 && t <= 22.0) {
    cursorVisible = true;
    cursorX = interpolate(t, [20.6, 21.2], [540, 815], { extrapolateRight: 'clamp' });
    cursorY = interpolate(t, [20.6, 21.2], [620, 395], { extrapolateRight: 'clamp' });
    tapFrame = Math.round(21.3 * fps);
  } else if (t >= 41.8 && t <= 44.5) {
    cursorVisible = true;
    cursorX = interpolate(t, [41.8, 42.4], [780, 610], { extrapolateRight: 'clamp' });
    cursorY = interpolate(t, [41.8, 42.4], [1280, 1045], { extrapolateRight: 'clamp' });
    tapFrame = Math.round(42.6 * fps);
  }

  const activeRam = t >= 21.3 && t <= 22.5;
  const activeCam = t > 22.5 && t <= 23.6;
  const activeBat = t > 23.6 && t <= 27.3;
  const activeTela = t >= 28.5 && t <= 30.8;
  const activePeso = t >= 30.8 && t <= 32.8;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0b0f', fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('iphone17/final_full_audio.mp3')} />

      {/* CONSTANT 65% TOP / 35% BOTTOM SPLIT-SCREEN CONTAINER */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '40px 24px 36px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {/* TOP 65% (1190px): HOOK CARD -> COMPARADOIS SITE WALKTHROUGH */}
        <div
          style={{
            height: 1190,
            borderRadius: 34,
            overflow: 'hidden',
            backgroundColor: LIGHT.bg,
            border: '2px solid rgba(255,255,255,0.12)',
            position: 'relative',
            boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
          }}
        >
          {/* Sticky Browser Chrome + Comparadois Header */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 40,
              backgroundColor: 'rgba(251, 251, 253, 0.97)',
              borderBottom: `2px solid ${LIGHT.line}`,
              padding: '18px 26px 14px 26px',
            }}
          >
            <div
              style={{
                backgroundColor: LIGHT.surface2,
                border: `1.5px solid ${LIGHT.line}`,
                borderRadius: RADIUS.pill,
                padding: '9px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                marginBottom: 12,
                fontSize: 22,
                color: LIGHT.ink2,
                fontWeight: 500,
              }}
            >
              <span style={{ color: LIGHT.win }}>🔒</span>
              <span>comparadois.com.br/celular/iphone-17-vs-pro-max</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: '#181b22', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>
                  vs
                </div>
                <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', color: LIGHT.ink }}>
                  Comparadois
                </span>
              </div>
              <div style={{ padding: '6px 18px', borderRadius: RADIUS.pill, backgroundColor: LIGHT.primarySoft, color: LIGHT.primary, fontSize: 20, fontWeight: 700 }}>
                Celulares
              </div>
            </div>
          </div>

          {/* Scrolling Comparadois Webpage */}
          <div
            style={{
              position: 'absolute',
              top: 148,
              left: 0,
              right: 0,
              transform: `translateY(${scrollY}px)`,
            }}
          >
            {/* SECTION 1: BREADCRUMB + H1 + PRODUCT PRICE CARDS */}
            <div style={{ padding: '22px 28px 30px 28px' }}>
              <div style={{ fontSize: 20, color: LIGHT.muted, marginBottom: 8 }}>
                Início / Celulares / Comparação
              </div>
              <div style={{ fontSize: 44, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: 22 }}>
                Apple iPhone 17 <span style={{ color: LIGHT.muted, fontWeight: 600 }}>vs</span> Apple iPhone 17 Pro Max
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                {[
                  {
                    name: 'Apple iPhone 17',
                    img: staticFile('iphone17/iphone17.webp'),
                    price: 'R$ 5.909,95',
                    rating: '★ 4,3',
                    highlight: t >= 9.9 && t <= 14.0,
                  },
                  {
                    name: 'iPhone 17 Pro Max',
                    img: staticFile('iphone17/iphone17_promax.webp'),
                    price: 'R$ 10.069,05',
                    rating: '★ 4,0',
                    highlight: t > 14.0 && t <= 16.5,
                  },
                ].map((p) => (
                  <div
                    key={p.name}
                    style={{
                      backgroundColor: LIGHT.surface,
                      borderRadius: 26,
                      border: `3px solid ${p.highlight ? LIGHT.primary : LIGHT.line}`,
                      boxShadow: p.highlight ? '0 14px 36px rgba(0, 113, 227, 0.22)' : '0 6px 20px rgba(0,0,0,0.04)',
                      padding: '22px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    <div style={{ width: 215, height: 215, borderRadius: 20, backgroundColor: LIGHT.surface2, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14, marginBottom: 14 }}>
                      <Img src={p.img} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div style={{ fontSize: 27, fontWeight: 700, color: LIGHT.ink, textAlign: 'center' }}>{p.name}</div>
                    <div style={{ fontSize: 20, color: LIGHT.muted, marginBottom: 14 }}>Apple · {p.rating}</div>
                    <div style={{ width: '100%', backgroundColor: LIGHT.primary, borderRadius: RADIUS.pill, padding: '12px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span style={{ backgroundColor: LIGHT.winSoft, color: LIGHT.winInk, fontSize: 15, fontWeight: 800, padding: '3px 10px', borderRadius: RADIUS.pill }}>MENOR PREÇO</span>
                      <span style={{ color: '#ffffff', fontSize: 28, fontWeight: 800 }}>{p.price}</span>
                    </div>
                    <div style={{ fontSize: 17, color: LIGHT.muted, marginTop: 10 }}>Mercado Livre</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 18, backgroundColor: LIGHT.winSoft, border: `2px solid ${LIGHT.win}`, borderRadius: 18, padding: '15px 20px', textAlign: 'center', fontSize: 25, fontWeight: 700, color: LIGHT.winInk }}>
                iPhone 17 está 41% mais barato · R$ 4.159 de diferença
              </div>
            </div>

            {/* SECTION 2: RESUMO DO CONFRONTO */}
            <div style={{ backgroundColor: LIGHT.sectionCompareBg, borderTop: `2px solid ${LIGHT.sectionCompareBorder}`, borderBottom: `2px solid ${LIGHT.sectionCompareBorder}`, padding: '38px 28px' }}>
              <div style={{ display: 'inline-block', padding: '6px 18px', borderRadius: RADIUS.pill, backgroundColor: LIGHT.primarySoft, color: LIGHT.primary, fontSize: 18, fontWeight: 700, textTransform: 'uppercase', marginBottom: 10 }}>
                ⇄ RESUMO DO CONFRONTO
              </div>
              <div style={{ fontSize: 38, fontWeight: 800, color: LIGHT.ink, marginBottom: 22 }}>Placar e custo-benefício</div>
              <div style={{ backgroundColor: LIGHT.surface, borderRadius: 26, border: `2px solid ${LIGHT.line}`, padding: '28px 24px' }}>
                <div style={{ fontSize: 25, fontWeight: 700, color: LIGHT.ink, marginBottom: 16 }}>Quem vence em mais atributos</div>
                <div style={{ width: '100%', height: 50, borderRadius: RADIUS.pill, backgroundColor: LIGHT.surface2, overflow: 'hidden', display: 'flex', marginBottom: 18 }}>
                  <div style={{ width: `${28.6 * barProgress}%`, backgroundColor: LIGHT.primary, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800 }}>2</div>
                  <div style={{ width: `${71.4 * barProgress}%`, backgroundColor: '#ff7a1a', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800 }}>5</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, fontWeight: 600 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: LIGHT.ink }}>
                    <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: LIGHT.primary, display: 'inline-block' }} />
                    iPhone 17 (2 pts)
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: LIGHT.ink }}>
                    <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#ff7a1a', display: 'inline-block' }} />
                    Pro Max (5 pts)
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: DETALHES TÉCNICOS */}
            <div style={{ padding: '38px 28px', backgroundColor: LIGHT.bg }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div style={{ fontSize: 36, fontWeight: 800, color: LIGHT.ink }}>Detalhes técnicos</div>
                <div style={{ padding: '10px 20px', borderRadius: RADIUS.pill, backgroundColor: diffToggleOn ? LIGHT.primary : LIGHT.surface, color: diffToggleOn ? '#ffffff' : LIGHT.ink, border: `2px solid ${diffToggleOn ? LIGHT.primary : LIGHT.lineStrong}`, fontSize: 20, fontWeight: 700 }}>
                  {diffToggleOn ? '✓ Só diferenças' : 'Mostrar só diferenças'}
                </div>
              </div>

              <div style={{ backgroundColor: LIGHT.surface, borderRadius: 26, border: `2px solid ${LIGHT.line}`, overflow: 'hidden' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', backgroundColor: LIGHT.surface2, padding: '14px 20px', borderBottom: `2px solid ${LIGHT.line}`, fontSize: 22, fontWeight: 700, color: LIGHT.ink, textAlign: 'center' }}>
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
                  <div key={row.label} style={{ borderBottom: `1.5px solid ${LIGHT.line}`, backgroundColor: row.focus ? '#f0f7ff' : LIGHT.surface, padding: '15px 18px' }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: row.focus ? LIGHT.primary : LIGHT.muted, textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center', marginBottom: 8 }}>
                      {row.cat} · {row.label}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      {[
                        { val: row.a, isWin: row.win === 'A' },
                        { val: row.b, isWin: row.win === 'B' },
                      ].map((cell, idx) => (
                        <div key={idx} style={{ padding: '15px 12px', borderRadius: 14, backgroundColor: cell.isWin ? LIGHT.winSoft : LIGHT.surface2, border: `2px solid ${cell.isWin ? LIGHT.win : row.win === 'tie' && row.focus ? LIGHT.primary : LIGHT.line}`, color: cell.isWin ? LIGHT.winInk : LIGHT.ink, fontSize: 24, fontWeight: cell.isWin || row.focus ? 800 : 600, textAlign: 'center' }}>
                          {cell.isWin ? `✓ ${cell.val}` : cell.val}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 4: CUSTO-BENEFÍCIO & VEREDITO */}
            <div style={{ padding: '22px 28px 220px 28px', backgroundColor: LIGHT.sectionCompareBg }}>
              <div style={{ backgroundColor: LIGHT.surface, borderRadius: 26, border: `2px solid ${LIGHT.line}`, padding: '28px 24px', marginBottom: 22 }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: LIGHT.ink, marginBottom: 16 }}>Nota de Custo-benefício</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div style={{ backgroundColor: LIGHT.primarySoft, border: `3px solid ${LIGHT.primary}`, borderRadius: 20, padding: '22px 14px', textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: LIGHT.ink, marginBottom: 4 }}>iPhone 17</div>
                    <div style={{ fontSize: 62, fontWeight: 800, color: LIGHT.primary, lineHeight: 1 }}>
                      9,3<span style={{ fontSize: 28, color: LIGHT.muted }}>/10</span>
                    </div>
                  </div>
                  <div style={{ backgroundColor: LIGHT.surface2, border: `2px solid ${LIGHT.line}`, borderRadius: 20, padding: '22px 14px', textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: LIGHT.ink, marginBottom: 4 }}>Pro Max</div>
                    <div style={{ fontSize: 62, fontWeight: 800, color: LIGHT.ink, lineHeight: 1 }}>
                      6,2<span style={{ fontSize: 28, color: LIGHT.muted }}>/10</span>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: '#e6e8ee', border: `2.5px solid ${LIGHT.primary}`, borderRadius: 26, padding: '28px 24px' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: LIGHT.primary, marginBottom: 6 }}>Qual escolher?</div>
                <div style={{ fontSize: 34, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.15, marginBottom: 14 }}>
                  Apple iPhone 17 é a escolha mais equilibrada
                </div>
                <div style={{ fontSize: 24, color: LIGHT.ink2, lineHeight: 1.45 }}>
                  • Lidera em custo-benefício (9,3 contra 6,2)<br />
                  • Pro Max vence em 5 de 7 especificações<br />
                  • iPhone 17 está 41% mais barato (- R$ 4.159)
                </div>
              </div>
            </div>
          </div>

          {/* OPENING HOOK CARD INSIDE TOP 65% PANEL (0s -> 9.15s) */}
          {hookOverlayOpacity > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: LIGHT.heroBg,
                opacity: hookOverlayOpacity,
                zIndex: 55,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '64px 44px 86px 44px',
              }}
            >
              <div style={{ transform: `scale(${hookScale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, backgroundColor: '#181b22', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18 }}>vs</div>
                  <span style={{ fontSize: 32, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.025em' }}>Comparadois</span>
                </div>
                <div style={{ backgroundColor: '#ff3b30', color: '#ffffff', padding: '11px 28px', borderRadius: RADIUS.pill, fontSize: 27, fontWeight: 800, letterSpacing: '0.03em', marginBottom: 24, boxShadow: '0 10px 28px rgba(0,0,0,0.28)' }}>
                  + R$ 4.159 DE DIFERENÇA
                </div>
                <div style={{ fontSize: 56, fontWeight: 800, color: '#ffffff', textAlign: 'center', lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: 34 }}>
                  iPhone 17 vs Pro Max: vale pagar tudo isso a mais?
                </div>
                <div style={{ width: '100%', backgroundColor: '#ffffff', borderRadius: RADIUS.xl, padding: '28px 24px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 14, boxShadow: '0 22px 54px rgba(0,0,0,0.3)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Img src={staticFile('iphone17/iphone17.webp')} style={{ width: 215, height: 215, objectFit: 'contain', marginBottom: 12 }} />
                    <div style={{ fontSize: 27, fontWeight: 800, color: LIGHT.ink }}>iPhone 17</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: LIGHT.win, marginTop: 4 }}>R$ 5.909</div>
                  </div>
                  <div style={{ backgroundColor: LIGHT.surface2, color: LIGHT.muted, fontSize: 28, fontWeight: 800, padding: '10px 18px', borderRadius: RADIUS.pill }}>vs</div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Img src={staticFile('iphone17/iphone17_promax.webp')} style={{ width: 215, height: 215, objectFit: 'contain', marginBottom: 12 }} />
                    <div style={{ fontSize: 27, fontWeight: 800, color: LIGHT.ink }}>17 Pro Max</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: LIGHT.danger, marginTop: 4 }}>R$ 10.069</div>
                  </div>
                </div>
                <div style={{ marginTop: 24, padding: '10px 24px', borderRadius: RADIUS.pill, backgroundColor: 'rgba(255,255,255,0.16)', color: '#dbeafe', fontSize: 25, fontWeight: 700 }}>
                  Tela 120 Hz · Câmeras · Bateria · Preço real
                </div>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM 35% (634px FIXED): SYNCED 360p AVATAR (0-9.15s) -> CONTEXTUAL B-ROLLS (9.15s-38.8s) */}
        <div
          style={{
            height: 634,
            borderRadius: 34,
            overflow: 'hidden',
            backgroundColor: '#181b22',
            border: '2px solid rgba(255,255,255,0.14)',
            position: 'relative',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
          }}
        >
          {isHook ? (
            <OffthreadVideo
              src={staticFile('iphone17/final_hook_avatar_360p.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%' }}
            />
          ) : (
            <ContextualBRollPanel />
          )}
        </div>
      </div>

      {/* FINAL CTA SCREEN (38.8s -> 45.0s) */}
      {ctaOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: LIGHT.heroBg,
            opacity: ctaOpacity,
            zIndex: 75,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '120px 56px 260px 56px',
          }}
        >
          <div style={{ transform: `scale(${ctaScale})`, backgroundColor: '#ffffff', borderRadius: RADIUS.xl, padding: '52px 44px', width: '100%', textAlign: 'center', boxShadow: '0 28px 70px rgba(0,0,0,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, backgroundColor: '#181b22', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 24 }}>vs</div>
              <span style={{ fontSize: 46, fontWeight: 800, color: LIGHT.ink, letterSpacing: '-0.03em' }}>Comparadois</span>
            </div>
            <div style={{ fontSize: 52, fontWeight: 800, color: LIGHT.ink, lineHeight: 1.12, letterSpacing: '-0.03em', marginBottom: 20 }}>
              Compare dois produtos. Escolha com clareza.
            </div>
            <div style={{ fontSize: 28, color: LIGHT.muted, marginBottom: 38, lineHeight: 1.4 }}>
              Celulares, notebooks, TVs e mais de 50 categorias lado a lado.
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 16, backgroundColor: LIGHT.dockBg, padding: '22px 38px', borderRadius: RADIUS.pill, boxShadow: '0 16px 36px rgba(0,0,0,0.25)' }}>
              <span style={{ color: LIGHT.dockInk, fontSize: 30, fontWeight: 600 }}>Acesse:</span>
              <span style={{ backgroundColor: LIGHT.dockCta, color: '#ffffff', padding: '10px 26px', borderRadius: RADIUS.pill, fontSize: 32, fontWeight: 800 }}>comparadois.com.br</span>
            </div>
          </div>
        </div>
      )}

      <TouchCursor x={cursorX} y={cursorY} tapFrame={tapFrame} visible={cursorVisible} />
      <SyncedCaptions topPx={isCta ? 1690 : 1240} />
    </AbsoluteFill>
  );
};
