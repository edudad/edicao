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
import { loadFont } from '@remotion/google-fonts/Inter';
import wordsTv from '../public/lg_oled_vs_samsung_oled/voice_full.words.json';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

interface WordItem {
  word: string;
  start: number;
  end: number;
}
const WORDS = wordsTv as WordItem[];
const LG_IMG = 'lg_oled_vs_samsung_oled/lg_oled_c4.webp';
const SAMSUNG_IMG = 'lg_oled_vs_samsung_oled/samsung_oled_s85h.webp';
const LOGO_IMG = 'brand/logo_comparadois.png';

const C = {
  bg: '#090f1a',
  card: '#111b2e',
  card2: '#16233a',
  blue: '#0071e3',
  blueLight: '#4da3ff',
  green: '#1d9b4a',
  greenBright: '#4ade80',
  orange: '#ff7a1a',
  white: '#ffffff',
  muted: '#94a3b8',
};

const SceneBox: React.FC<{
  frame: number;
  fps: number;
  startSec: number;
  endSec: number;
  children: React.ReactNode;
}> = ({ frame, fps, startSec, endSec, children }) => {
  const sf = Math.round(startSec * fps);
  const ef = Math.round(endSec * fps);
  if (frame < sf - 4 || frame > ef + 6) return null;
  const local = Math.max(0, frame - sf);
  const sp = spring({ frame: local, fps, config: { damping: 14, stiffness: 170 } });
  const op =
    interpolate(frame, [sf - 2, sf + 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [ef - 6, ef + 2], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        top: 375,
        bottom: 515,
        left: 48,
        right: 112,
        opacity: op,
        transform: `scale(${0.92 + sp * 0.08})`,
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

const ScoreGauge: React.FC<{ score: number; label: string; color: string; frame: number; startFrame: number }> = ({
  score,
  label,
  color,
  frame,
  startFrame,
}) => {
  const pct = interpolate(frame, [startFrame, startFrame + 32], [0, score / 10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const r = 82;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative', width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="200" height="200" viewBox="0 0 200 200" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="100" cy="100" r={r} fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.18)" strokeWidth="14" />
          <circle cx="100" cy="100" r={r} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)} />
        </svg>
        <div style={{ position: 'absolute', fontSize: 54, fontWeight: 900, color }}>
          {score.toFixed(1).replace('.', ',')}
        </div>
      </div>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.white }}>{label}</div>
    </div>
  );
};

const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const groups: WordItem[][] = [];
  for (let i = 0; i < WORDS.length; i += 3) groups.push(WORDS.slice(i, i + 3));
  const activeGroup = groups.find((g) => t >= g[0].start - 0.05 && t <= g[g.length - 1].end + 0.2);
  if (!activeGroup) return null;

  return (
    <div style={{ position: 'absolute', top: 1475, left: 44, right: 96, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', zIndex: 90 }}>
      <div style={{ backgroundColor: 'rgba(17,27,46,0.92)', borderRadius: 24, padding: '15px 28px', display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 14px', border: '2px solid rgba(77,163,255,0.34)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
        {activeGroup.map((w, idx) => {
          const cur = t >= w.start - 0.04 && t <= w.end + 0.06;
          return (
            <span key={idx} style={{ fontFamily, fontSize: 40, fontWeight: 900, color: cur ? C.greenBright : C.white, transform: cur ? 'scale(1.07)' : 'scale(1)' }}>
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const ShortsTvOledMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gridY = (frame * 1.1) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, color: C.white, overflow: 'hidden' }}>
      <Audio src={staticFile('lg_oled_vs_samsung_oled/voice_full.mp3')} />

      {/* V04 Dark Tech Grid + Glow Orbs */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage: 'linear-gradient(rgba(77,163,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77,163,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          transform: `translateY(${-gridY}px)`,
        }}
      />
      <div style={{ position: 'absolute', top: 140, left: -120, width: 520, height: 520, borderRadius: '50%', background: C.blue, opacity: 0.16, filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', bottom: 260, right: -100, width: 500, height: 500, borderRadius: '50%', background: C.green, opacity: 0.14, filter: 'blur(90px)' }} />

      {/* Top Brand Pill */}
      <div style={{ position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 80 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 24px', borderRadius: 999, background: 'rgba(17,27,46,0.9)', border: '2px solid rgba(77,163,255,0.38)' }}>
          <Img src={staticFile(LOGO_IMG)} style={{ width: 30, height: 30, borderRadius: 7 }} />
          <span style={{ fontSize: 22, fontWeight: 900, color: C.white }}>comparadois.com.br</span>
        </div>
      </div>

      {/* SCENE 1 (0.0s–6.0s): Giant Price Diff Hook */}
      <SceneBox frame={frame} fps={fps} startSec={0} endSec={6.0}>
        {(() => {
          const diff = Math.round(interpolate(frame, [4, 48], [0, 4214], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          return (
            <>
              <div style={{ padding: '10px 24px', borderRadius: 999, background: C.orange, fontSize: 24, fontWeight: 900, marginBottom: 16 }}>
                📺 DUELO OLED 55" 4K
              </div>
              <div style={{ fontSize: 108, fontWeight: 900, color: C.greenBright, lineHeight: 1, letterSpacing: -3 }}>
                R$ {diff.toLocaleString('pt-BR')}
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, marginTop: 12, textAlign: 'center' }}>
                DE DIFERENÇA ENTRE AS DUAS!
              </div>
              <div style={{ display: 'flex', gap: 22, marginTop: 28, width: '100%' }}>
                <div style={{ flex: 1, padding: 18, borderRadius: 22, background: C.card, border: `2.5px solid ${C.greenBright}`, textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 900 }}>Samsung S85H</div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: C.greenBright }}>R$ 5.626</div>
                </div>
                <div style={{ flex: 1, padding: 18, borderRadius: 22, background: C.card, border: `2.5px solid ${C.orange}`, textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 900 }}>LG OLED C4</div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: C.orange }}>R$ 9.840</div>
                </div>
              </div>
            </>
          );
        })()}
      </SceneBox>

      {/* SCENE 2 (6.0s–17.0s): Showroom + Price Bars */}
      <SceneBox frame={frame} fps={fps} startSec={6.0} endSec={17.0}>
        <div style={{ fontSize: 24, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5, marginBottom: 18 }}>
          SAMSUNG SAI 43% MAIS BARATA!
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: 22, borderRadius: 26, background: C.card, border: `3px solid ${C.greenBright}` }}>
            <div style={{ width: 220, height: 150, borderRadius: 16, background: C.white, padding: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Img src={staticFile(SAMSUNG_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.greenBright }}>🏆 -43% MAIS BARATA</div>
              <div style={{ fontSize: 32, fontWeight: 900 }}>Samsung OLED S85H 55"</div>
              <div style={{ fontSize: 42, fontWeight: 900, color: C.greenBright }}>R$ 5.626</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: 22, borderRadius: 26, background: C.card, border: `3px solid ${C.orange}` }}>
            <div style={{ width: 220, height: 150, borderRadius: 16, background: C.white, padding: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Img src={staticFile(LG_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.orange }}>⚡ 3 DE 4 SPECS</div>
              <div style={{ fontSize: 32, fontWeight: 900 }}>LG OLED evo C4 55"</div>
              <div style={{ fontSize: 42, fontWeight: 900, color: C.orange }}>R$ 9.840</div>
            </div>
          </div>
        </div>
      </SceneBox>

      {/* SCENE 3 (17.0s–30.5s): LG C4 Technical Wins */}
      <SceneBox frame={frame} fps={fps} startSec={17.0} endSec={30.5}>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.orange, letterSpacing: 1.5 }}>PLACAR TÉCNICO · 3 × 1 LG</div>
          <div style={{ fontSize: 48, fontWeight: 900 }}>ONDE A LG C4 VENCE ⚡</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
          {[
            { i: '🎮', t: 'OLED evo 144 Hz', s: 'Mais fluidez pra jogos (vs 120 Hz)' },
            { i: '🎬', t: 'Dolby Vision + HDR10', s: 'Suporte completo de cinema' },
            { i: '🔊', t: '40 W de Som Integrado', s: 'O dobro de potência (vs 20 W)' },
            { i: '🔌', t: '3 Portas USB + webOS 24', s: 'Mais conexões (vs 2 USB)' },
          ].map((x) => (
            <div key={x.t} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px', borderRadius: 22, background: C.card, border: `2px solid ${C.orange}77` }}>
              <span style={{ fontSize: 38 }}>{x.i}</span>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900 }}>{x.t}</div>
                <div style={{ fontSize: 20, fontWeight: 600, color: C.muted }}>{x.s}</div>
              </div>
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 4 (30.5s–38.5s): Samsung S85H Response */}
      <SceneBox frame={frame} fps={fps} startSec={30.5} endSec={38.5}>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5 }}>RESPOSTA DA SAMSUNG S85H</div>
          <div style={{ fontSize: 48, fontWeight: 900 }}>OLED 4K SEM PAGAR O DOBRO</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, width: '100%' }}>
          {[
            { i: '✨', v: 'OLED 4K', s: 'Pretos perfeitos 55"' },
            { i: '⚡', v: '120 Hz', s: 'Ótima para games' },
            { i: '🔌', v: '4 HDMI', s: 'Mesma quantidade' },
            { i: '🪶', v: '13 kg ✓', s: 'Mais leve (vs 14,1 kg)' },
          ].map((m) => (
            <div key={m.v} style={{ padding: 24, borderRadius: 24, background: C.card, border: `2.5px solid ${C.greenBright}66` }}>
              <div style={{ fontSize: 38 }}>{m.i}</div>
              <div style={{ fontSize: 36, fontWeight: 900, color: C.greenBright }}>{m.v}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.muted }}>{m.s}</div>
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 5 (38.5s–43.5s): Cost-Benefit Circular Gauges */}
      <SceneBox frame={frame} fps={fps} startSec={38.5} endSec={43.5}>
        <div style={{ fontSize: 26, fontWeight: 900, color: C.blueLight, letterSpacing: 2, marginBottom: 14 }}>
          NOTA DE CUSTO-BENEFÍCIO · COMPARADOIS
        </div>
        <div style={{ display: 'flex', gap: 56, alignItems: 'center', justifyContent: 'center', marginTop: 12 }}>
          <ScoreGauge score={8.9} label="Samsung S85H 🏆" color={C.greenBright} frame={frame} startFrame={Math.round(38.5 * fps)} />
          <ScoreGauge score={6.1} label="LG OLED C4" color={C.orange} frame={frame} startFrame={Math.round(38.5 * fps)} />
        </div>
        <div style={{ marginTop: 28, padding: '12px 28px', borderRadius: 999, background: 'rgba(29,155,74,0.2)', border: `2px solid ${C.greenBright}`, fontSize: 28, fontWeight: 900, color: C.greenBright }}>
          SAMSUNG DISPARA: -R$ 4.214!
        </div>
      </SceneBox>

      {/* SCENE 6 (43.5s–50.8s): Verdict & Poll CTA */}
      <SceneBox frame={frame} fps={fps} startSec={43.5} endSec={50.8}>
        <div style={{ fontSize: 44, fontWeight: 900, textAlign: 'center', marginBottom: 22 }}>
          QUAL VOCÊ COLOCAVA NA SALA? 👇
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%' }}>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(29,155,74,0.18)', border: `3px solid ${C.greenBright}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright }}>🏆 ECONOMIZAR R$ 4.214</div>
            <div style={{ fontSize: 36, fontWeight: 900, marginTop: 4 }}>Samsung OLED S85H 55"</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>R$ 5.626 · Nota 8,9/10 · 120 Hz</div>
          </div>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(255,122,26,0.16)', border: `3px solid ${C.orange}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.orange }}>🎮 144 HZ + SOM DE 40 W</div>
            <div style={{ fontSize: 36, fontWeight: 900, marginTop: 4 }}>LG OLED evo C4 55"</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>R$ 9.840 · Dolby Vision · 3 de 4 specs</div>
          </div>
        </div>
      </SceneBox>

      <KineticCaptions />
    </AbsoluteFill>
  );
};
