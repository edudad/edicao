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
import wordsData from '../public/ipad10_vs_tabs9fe/voice_full.words.json';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

interface WordItem { word: string; start: number; end: number; }
const WORDS = wordsData as WordItem[];
const IPAD_IMG = 'ipad10_vs_tabs9fe/ipad_10.webp';
const TAB_IMG = 'ipad10_vs_tabs9fe/tab_s9_fe.webp';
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

export const ShortsTabletMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gridY = (frame * 1.1) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, color: C.white, overflow: 'hidden' }}>
      <Audio src={staticFile('ipad10_vs_tabs9fe/voice_full.mp3')} />
      <div style={{ position: 'absolute', inset: -60, backgroundImage: 'linear-gradient(rgba(77,163,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77,163,255,0.06) 1px, transparent 1px)', backgroundSize: '48px 48px', transform: `translateY(${-gridY}px)` }} />
      <div style={{ position: 'absolute', top: 130, left: -120, width: 520, height: 520, borderRadius: '50%', background: C.blue, opacity: 0.16, filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', bottom: 260, right: -100, width: 500, height: 500, borderRadius: '50%', background: C.green, opacity: 0.14, filter: 'blur(90px)' }} />

      <div style={{ position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 80 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 24px', borderRadius: 999, background: 'rgba(17,27,46,0.9)', border: '2px solid rgba(77,163,255,0.38)' }}>
          <Img src={staticFile(LOGO_IMG)} style={{ width: 30, height: 30, borderRadius: 7 }} />
          <span style={{ fontSize: 22, fontWeight: 900, color: C.white }}>comparadois.com.br</span>
        </div>
      </div>

      {/* SCENE 1 (0.0s–6.8s): Hook iPad vs Android */}
      <SceneBox frame={frame} fps={fps} startSec={0} endSec={6.8}>
        <div style={{ padding: '10px 24px', borderRadius: 999, background: C.orange, fontSize: 24, fontWeight: 900, marginBottom: 16 }}>
          📱 MELHOR TABLET 2026
        </div>
        <div style={{ fontSize: 66, fontWeight: 900, textAlign: 'center', lineHeight: 1.04, letterSpacing: -2 }}>
          <span style={{ color: C.blueLight }}>iPAD</span> OU <span style={{ color: C.greenBright }}>ANDROID?</span>
        </div>
        <div style={{ marginTop: 22, padding: '12px 30px', borderRadius: 999, background: C.card2, border: `2.5px solid ${C.greenBright}`, fontSize: 34, fontWeight: 900, color: C.greenBright }}>
          SÓ R$ 5 DE DIFERENÇA! 🤯
        </div>
      </SceneBox>

      {/* SCENE 2 (6.8s–16.5s): Showroom Same Price */}
      <SceneBox frame={frame} fps={fps} startSec={6.8} endSec={16.5}>
        <div style={{ fontSize: 24, fontWeight: 900, color: C.blueLight, letterSpacing: 1.5, marginBottom: 18 }}>
          MESMO PREÇO · 10,9 POLEGADAS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: 22, borderRadius: 26, background: C.card, border: `3px solid ${C.greenBright}` }}>
            <div style={{ width: 205, height: 165, borderRadius: 18, background: C.white, padding: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Img src={staticFile(TAB_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.greenBright }}>🏆 5 DE 9 SPECS · NOTA 9,0</div>
              <div style={{ fontSize: 32, fontWeight: 900 }}>Galaxy Tab S9 FE</div>
              <div style={{ fontSize: 42, fontWeight: 900, color: C.greenBright }}>R$ 3.699</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: 22, borderRadius: 26, background: C.card, border: `3px solid ${C.blueLight}` }}>
            <div style={{ width: 205, height: 165, borderRadius: 18, background: C.white, padding: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Img src={staticFile(IPAD_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.blueLight }}>🍎 CHIP A14 BIONIC</div>
              <div style={{ fontSize: 32, fontWeight: 900 }}>Apple iPad 10ª Ger.</div>
              <div style={{ fontSize: 42, fontWeight: 900, color: C.blueLight }}>R$ 3.704</div>
            </div>
          </div>
        </div>
      </SceneBox>

      {/* SCENE 3 (16.5s–27.8s): Tab S9 FE Wins 5x4 */}
      <SceneBox frame={frame} fps={fps} startSec={16.5} endSec={27.8}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5 }}>PLACAR TÉCNICO · 5 × 4 SAMSUNG</div>
          <div style={{ fontSize: 46, fontWeight: 900 }}>ONDE O TAB S9 FE VENCE ✓</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, width: '100%' }}>
          {[
            { i: '✨', v: '90 Hz', s: 'Tela mais fluida (vs 60 Hz)' },
            { i: '🧠', v: '6 GB RAM', s: 'vs 4 GB no iPad' },
            { i: '💾', v: '128 GB', s: 'O dobro de espaço (vs 64)' },
            { i: '🔋', v: '8.000 mAh', s: 'Mais bateria (vs 7.606)' },
          ].map((m) => (
            <div key={m.v} style={{ padding: 22, borderRadius: 24, background: C.card, border: `2.5px solid ${C.greenBright}77` }}>
              <div style={{ fontSize: 36 }}>{m.i}</div>
              <div style={{ fontSize: 36, fontWeight: 900, color: C.greenBright }}>{m.v}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.muted }}>{m.s}</div>
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 4 (27.8s–38.5s): iPad 10 Response + AnTuTu */}
      <SceneBox frame={frame} fps={fps} startSec={27.8} endSec={38.5}>
        {(() => {
          const lf = Math.max(0, frame - Math.round(27.8 * fps));
          const wIpad = interpolate(lf, [10, 46], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const wTab = interpolate(lf, [10, 46], [0, 75], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.blueLight, letterSpacing: 1.5 }}>RESPOSTA DO iPAD 10ª GER.</div>
                <div style={{ fontSize: 48, fontWeight: 900 }}>CHIP A14 BIONIC MAIS FORTE ⚡</div>
              </div>
              <div style={{ padding: 22, borderRadius: 24, background: C.card2, border: `2px solid ${C.blueLight}55` }}>
                <div style={{ fontSize: 20, fontWeight: 900, marginBottom: 12 }}>BENCHMARK ANTUTU</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
                  <span style={{ width: 170, fontSize: 21, fontWeight: 900, color: C.blueLight }}>iPad: 800k ✓</span>
                  <div style={{ flex: 1, height: 24, borderRadius: 99, background: '#1e293b', overflow: 'hidden' }}>
                    <div style={{ width: `${wIpad}%`, height: '100%', background: C.blueLight }} />
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ width: 170, fontSize: 21, fontWeight: 800, color: C.muted }}>Tab S9 FE: 600k</span>
                  <div style={{ flex: 1, height: 24, borderRadius: 99, background: '#1e293b', overflow: 'hidden' }}>
                    <div style={{ width: `${wTab}%`, height: '100%', background: '#64748b' }} />
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ flex: 1, padding: 20, borderRadius: 20, background: C.card, border: `2px solid ${C.blueLight}66`, textAlign: 'center' }}>
                  <div style={{ fontSize: 32, fontWeight: 900, color: C.blueLight }}>📸 12 MP</div>
                  <div style={{ fontSize: 19, color: C.muted }}>Câmera traseira (vs 8 MP)</div>
                </div>
                <div style={{ flex: 1, padding: 20, borderRadius: 20, background: C.card, border: `2px solid ${C.blueLight}66`, textAlign: 'center' }}>
                  <div style={{ fontSize: 32, fontWeight: 900, color: C.blueLight }}>🪶 477 g</div>
                  <div style={{ fontSize: 19, color: C.muted }}>Mais leve (vs 523 g)</div>
                </div>
              </div>
            </div>
          );
        })()}
      </SceneBox>

      {/* SCENE 5 (38.5s–42.8s): Cost-Benefit Gauges */}
      <SceneBox frame={frame} fps={fps} startSec={38.5} endSec={42.8}>
        <div style={{ fontSize: 26, fontWeight: 900, color: C.blueLight, letterSpacing: 2, marginBottom: 12 }}>
          NOTA DE CUSTO-BENEFÍCIO · COMPARADOIS
        </div>
        <div style={{ display: 'flex', gap: 56, marginTop: 10 }}>
          <ScoreGauge score={9.0} label="Tab S9 FE 🏆" color={C.greenBright} frame={frame} startFrame={Math.round(38.5 * fps)} />
          <ScoreGauge score={8.5} label="iPad 10ª Ger." color={C.blueLight} frame={frame} startFrame={Math.round(38.5 * fps)} />
        </div>
      </SceneBox>

      {/* SCENE 6 (42.8s–49.6s): Verdict Poll */}
      <SceneBox frame={frame} fps={fps} startSec={42.8} endSec={49.6}>
        <div style={{ fontSize: 44, fontWeight: 900, textAlign: 'center', marginBottom: 22 }}>
          QUAL DOS DOIS VOCÊ LEVAVA? 👇
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%' }}>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(29,155,74,0.18)', border: `3px solid ${C.greenBright}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright }}>🏆 MAIS ESPAÇO + 90 HZ + BATERIA</div>
            <div style={{ fontSize: 36, fontWeight: 900, marginTop: 4 }}>Samsung Galaxy Tab S9 FE</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>R$ 3.699 · 128 GB · 6 GB RAM · Nota 9,0</div>
          </div>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(0,113,227,0.18)', border: `3px solid ${C.blueLight}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.blueLight }}>🍎 CHIP A14 + iPadOS + LEVE</div>
            <div style={{ fontSize: 36, fontWeight: 900, marginTop: 4 }}>Apple iPad 10ª Geração</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>R$ 3.704 · 800k AnTuTu · 477 g</div>
          </div>
        </div>
      </SceneBox>

      <KineticCaptions />
    </AbsoluteFill>
  );
};
