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
import wordsData from '../public/arno_vet6_vs_mondial_vtx/voice_full.words.json';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

interface WordItem { word: string; start: number; end: number; }
const WORDS = wordsData as WordItem[];
const ARNO_IMG = 'arno_vet6_vs_mondial_vtx/arno_vet6.webp';
const MONDIAL_IMG = 'arno_vet6_vs_mondial_vtx/mondial_vtx.webp';
const LOGO_IMG = 'brand/logo_comparadois.png';

const C = {
  bg: '#090f1a',
  card: '#111b2e',
  card2: '#16233a',
  blue: '#0071e3',
  blueLight: '#4da3ff',
  cyan: '#38bdf8',
  green: '#1d9b4a',
  greenBright: '#4ade80',
  orange: '#ff7a1a',
  white: '#ffffff',
  muted: '#94a3b8',
};

const SceneBox: React.FC<{ frame: number; fps: number; startSec: number; endSec: number; children: React.ReactNode }> = ({
  frame, fps, startSec, endSec, children,
}) => {
  const sf = Math.round(startSec * fps);
  const ef = Math.round(endSec * fps);
  if (frame < sf - 4 || frame > ef + 6) return null;
  const local = Math.max(0, frame - sf);
  const sp = spring({ frame: local, fps, config: { damping: 14, stiffness: 175 } });
  const op =
    interpolate(frame, [sf - 2, sf + 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [ef - 6, ef + 2], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', top: 375, bottom: 515, left: 48, right: 112, opacity: op, transform: `scale(${0.92 + sp * 0.08})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </div>
  );
};

const ScoreGauge: React.FC<{ score: number; label: string; color: string; frame: number; startFrame: number }> = ({
  score, label, color, frame, startFrame,
}) => {
  const pct = interpolate(frame, [startFrame, startFrame + 30], [0, score / 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const r = 82;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative', width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="200" height="200" viewBox="0 0 200 200" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="100" cy="100" r={r} fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.18)" strokeWidth="14" />
          <circle cx="100" cy="100" r={r} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)} />
        </svg>
        <div style={{ position: 'absolute', fontSize: 54, fontWeight: 900, color }}>{score.toFixed(1).replace('.', ',')}</div>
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
          return <span key={idx} style={{ fontFamily, fontSize: 40, fontWeight: 900, color: cur ? C.greenBright : C.white, transform: cur ? 'scale(1.07)' : 'scale(1)' }}>{w.word}</span>;
        })}
      </div>
    </div>
  );
};

export const ShortsVentiladorVet6Motion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gridY = (frame * 1.1) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, color: C.white, overflow: 'hidden' }}>
      <Audio src={staticFile('arno_vet6_vs_mondial_vtx/voice_full.mp3')} />
      <div style={{ position: 'absolute', inset: -60, backgroundImage: 'linear-gradient(rgba(77,163,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77,163,255,0.06) 1px, transparent 1px)', backgroundSize: '48px 48px', transform: `translateY(${-gridY}px)` }} />
      <div style={{ position: 'absolute', top: 130, left: -120, width: 520, height: 520, borderRadius: '50%', background: C.blue, opacity: 0.15, filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', bottom: 260, right: -100, width: 500, height: 500, borderRadius: '50%', background: C.green, opacity: 0.14, filter: 'blur(90px)' }} />

      <div style={{ position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 80 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 24px', borderRadius: 999, background: 'rgba(17,27,46,0.9)', border: '2px solid rgba(77,163,255,0.38)' }}>
          <Img src={staticFile(LOGO_IMG)} style={{ width: 30, height: 30, borderRadius: 7 }} />
          <span style={{ fontSize: 22, fontWeight: 900, color: C.white }}>comparadois.com.br</span>
        </div>
      </div>

      {/* SCENE 1 (0.0s–5.0s): Price Diff Hook */}
      <SceneBox frame={frame} fps={fps} startSec={0} endSec={5.0}>
        {(() => {
          const diff = Math.round(interpolate(frame, [4, 42], [0, 337], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          return (
            <>
              <div style={{ padding: '10px 24px', borderRadius: 999, background: C.orange, fontSize: 24, fontWeight: 900, marginBottom: 16 }}>
                🌬️ VENTILADOR COLUNA 40 CM
              </div>
              <div style={{ fontSize: 118, fontWeight: 900, color: C.greenBright, lineHeight: 1, letterSpacing: -3 }}>
                R$ {diff}
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, marginTop: 12, textAlign: 'center' }}>
                DE DIFERENÇA ENTRE OS DOIS!
              </div>
              <div style={{ display: 'flex', gap: 22, marginTop: 28, width: '100%' }}>
                <div style={{ flex: 1, padding: 18, borderRadius: 22, background: C.card, border: `2.5px solid ${C.greenBright}`, textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 900 }}>Mondial VTX</div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: C.greenBright }}>R$ 298</div>
                </div>
                <div style={{ flex: 1, padding: 18, borderRadius: 22, background: C.card, border: `2.5px solid ${C.orange}`, textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 900 }}>Arno VET6</div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: C.orange }}>R$ 635</div>
                </div>
              </div>
            </>
          );
        })()}
      </SceneBox>

      {/* SCENE 2 (5.0s–15.5s): Product Showroom */}
      <SceneBox frame={frame} fps={fps} startSec={5.0} endSec={15.5}>
        <div style={{ fontSize: 24, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5, marginBottom: 18 }}>
          MONDIAL SAI 53% MAIS BARATO!
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: 22, borderRadius: 26, background: C.card, border: `3px solid ${C.greenBright}` }}>
            <div style={{ width: 195, height: 195, borderRadius: 18, background: C.white, padding: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Img src={staticFile(MONDIAL_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.greenBright }}>🏆 -53% MAIS BARATO</div>
              <div style={{ fontSize: 32, fontWeight: 900 }}>Mondial Super Turbo 8P</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: C.greenBright }}>R$ 298,89</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: 22, borderRadius: 26, background: C.card, border: `3px solid ${C.orange}` }}>
            <div style={{ width: 195, height: 195, borderRadius: 18, background: C.white, padding: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Img src={staticFile(ARNO_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.orange }}>⚡ 5 DE 6 SPECS · MOTOR DC</div>
              <div style={{ fontSize: 32, fontWeight: 900 }}>Arno Silence Evolution</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: C.orange }}>R$ 635,55</div>
            </div>
          </div>
        </div>
      </SceneBox>

      {/* SCENE 3 (15.5s–29.5s): Arno 5x1 Technical Power */}
      <SceneBox frame={frame} fps={fps} startSec={15.5} endSec={29.5}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.cyan, letterSpacing: 1.5 }}>PLACAR TÉCNICO · 5 × 1 ARNO</div>
          <div style={{ fontSize: 48, fontWeight: 900 }}>SILÊNCIO DE SUSSURRO 🤫</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, width: '100%' }}>
          {[
            { i: '🤫', v: '25 dB', s: 'Ultra silencioso (vs 58 dB)' },
            { i: '⚡', v: 'Motor DC', s: 'Apenas 32 W de potência' },
            { i: '🎚️', v: '8 Veloc.', s: 'vs 3 no Mondial' },
            { i: '🎮', v: 'Controle', s: '+ Timer + Bivolt ✓' },
          ].map((m) => (
            <div key={m.v} style={{ padding: 22, borderRadius: 24, background: C.card, border: `2.5px solid ${C.cyan}77` }}>
              <div style={{ fontSize: 36 }}>{m.i}</div>
              <div style={{ fontSize: 36, fontWeight: 900, color: C.cyan }}>{m.v}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.muted }}>{m.s}</div>
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 4 (29.5s–36.5s): Mondial Response */}
      <SceneBox frame={frame} fps={fps} startSec={29.5} endSec={36.5}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5 }}>RESPOSTA DO MONDIAL VTX</div>
          <div style={{ fontSize: 48, fontWeight: 900 }}>MENOS DA METADE DO PREÇO</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
          {[
            '💰 R$ 337 mais barato (R$ 298,89)',
            '🌀 8 pás + 78 m³/min de vazão forte',
            '🪶 Mais leve: 5,8 kg (vs 6,17 kg) · Altura 1,50 m',
          ].map((b) => (
            <div key={b} style={{ padding: '20px 24px', borderRadius: 22, background: C.card, border: `2.5px solid ${C.greenBright}77`, fontSize: 26, fontWeight: 800 }}>
              {b}
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 5 (36.5s–41.0s): Cost-Benefit Gauges */}
      <SceneBox frame={frame} fps={fps} startSec={36.5} endSec={41.0}>
        <div style={{ fontSize: 26, fontWeight: 900, color: C.blueLight, letterSpacing: 2, marginBottom: 12 }}>
          NOTA DE CUSTO-BENEFÍCIO · COMPARADOIS
        </div>
        <div style={{ display: 'flex', gap: 56, marginTop: 10 }}>
          <ScoreGauge score={7.0} label="Mondial VTX 🏆" color={C.greenBright} frame={frame} startFrame={Math.round(36.5 * fps)} />
          <ScoreGauge score={5.2} label="Arno VET6" color={C.orange} frame={frame} startFrame={Math.round(36.5 * fps)} />
        </div>
      </SceneBox>

      {/* SCENE 6 (41.0s–48.8s): Verdict Poll */}
      <SceneBox frame={frame} fps={fps} startSec={41.0} endSec={48.8}>
        <div style={{ fontSize: 44, fontWeight: 900, textAlign: 'center', marginBottom: 22 }}>
          QUAL SALVA O SEU VERÃO? 👇
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%' }}>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(56,189,248,0.16)', border: `3px solid ${C.cyan}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.cyan }}>🤫 SILÊNCIO EXTREMO + CONTROLE</div>
            <div style={{ fontSize: 36, fontWeight: 900, marginTop: 4 }}>Arno Silence Evolution</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>R$ 635 · 25 dB · Motor DC 32 W · Bivolt</div>
          </div>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(29,155,74,0.18)', border: `3px solid ${C.greenBright}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright }}>🏆 ECONOMIZAR R$ 337 (-53%)</div>
            <div style={{ fontSize: 36, fontWeight: 900, marginTop: 4 }}>Mondial Super Turbo 8P</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>R$ 298 · Nota 7,0/10 · 78 m³/min</div>
          </div>
        </div>
      </SceneBox>

      <KineticCaptions />
    </AbsoluteFill>
  );
};
