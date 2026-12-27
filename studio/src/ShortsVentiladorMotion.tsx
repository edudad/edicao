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
import wordsFan from '../public/arno_vs_mondial_ventilador/voice_full.words.json';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

interface WordItem {
  word: string;
  start: number;
  end: number;
}
const WORDS = wordsFan as WordItem[];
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

// Animated Spinning Vector Fan (Table = Arno, Pedestal = Mondial)
const AnimatedFanSvg: React.FC<{ frame: number; color: string; type: 'table' | 'pedestal'; size?: number }> = ({
  frame,
  color,
  type,
  size = 210,
}) => {
  const spin = (frame * (type === 'table' ? 14 : 18)) % 360;
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 200 230">
      {/* Stand */}
      {type === 'table' ? (
        <>
          <rect x="88" y="150" width="24" height="44" rx="8" fill="#334155" />
          <ellipse cx="100" cy="202" rx="56" ry="14" fill="#1e293b" stroke={color} strokeWidth="3.5" />
        </>
      ) : (
        <>
          <rect x="92" y="135" width="16" height="72" rx="6" fill="#334155" />
          <ellipse cx="100" cy="212" rx="62" ry="12" fill="#1e293b" stroke={color} strokeWidth="3.5" />
        </>
      )}
      {/* Outer Cage */}
      <circle cx="100" cy="88" r="76" fill="rgba(15,23,42,0.85)" stroke={color} strokeWidth="5" />
      <circle cx="100" cy="88" r="56" fill="none" stroke="rgba(148,163,184,0.22)" strokeWidth="2" strokeDasharray="6 6" />
      {/* Spinning Blades */}
      <g transform={`rotate(${spin} 100 88)`}>
        {[0, 60, 120, 180, 240, 300].map((ang) => (
          <ellipse
            key={ang}
            cx="100"
            cy="48"
            rx="14"
            ry="32"
            fill={color}
            opacity="0.82"
            transform={`rotate(${ang} 100 88)`}
          />
        ))}
      </g>
      <circle cx="100" cy="88" r="16" fill="#0f172a" stroke="#ffffff" strokeWidth="3" />
    </svg>
  );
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

export const ShortsVentiladorMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gridY = (frame * 1.1) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, color: C.white, overflow: 'hidden' }}>
      <Audio src={staticFile('arno_vs_mondial_ventilador/voice_full.mp3')} />

      {/* V04 Dark Tech Animated Grid + Orbs */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage: 'linear-gradient(rgba(77,163,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77,163,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          transform: `translateY(${-gridY}px)`,
        }}
      />
      <div style={{ position: 'absolute', top: 120, left: -120, width: 520, height: 520, borderRadius: '50%', background: C.blue, opacity: 0.14, filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', bottom: 260, right: -100, width: 500, height: 500, borderRadius: '50%', background: C.green, opacity: 0.14, filter: 'blur(90px)' }} />

      {/* Top Brand Pill (Safe Zone top: 290px) */}
      <div style={{ position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 80 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 24px', borderRadius: 999, background: 'rgba(17,27,46,0.9)', border: '2px solid rgba(77,163,255,0.38)' }}>
          <Img src={staticFile(LOGO_IMG)} style={{ width: 30, height: 30, borderRadius: 7 }} />
          <span style={{ fontSize: 22, fontWeight: 900, color: C.white }}>comparadois.com.br</span>
        </div>
      </div>

      {/* SCENE 1 (0.0s–7.2s): Hook */}
      <SceneBox frame={frame} fps={fps} startSec={0} endSec={7.2}>
        <div style={{ padding: '10px 24px', borderRadius: 999, background: C.orange, fontSize: 24, fontWeight: 900, marginBottom: 18 }}>
          🌬️ GUIA DE COMPRA · VENTILADOR
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, textAlign: 'center', lineHeight: 1.04, letterSpacing: -1.5, marginBottom: 24 }}>
          FRESQUINHO SEM <span style={{ color: C.greenBright }}>BARULHO DE AVIÃO!</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <AnimatedFanSvg frame={frame} color={C.greenBright} type="table" size={200} />
          <div style={{ width: 92, height: 92, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 900, boxShadow: '0 0 36px rgba(0,113,227,0.6)' }}>
            VS
          </div>
          <AnimatedFanSvg frame={frame} color={C.orange} type="pedestal" size={200} />
        </div>
      </SceneBox>

      {/* SCENE 2 (7.2s–14.8s): Product Showroom */}
      <SceneBox frame={frame} fps={fps} startSec={7.2} endSec={14.8}>
        <div style={{ fontSize: 24, fontWeight: 900, color: C.blueLight, letterSpacing: 1.5, marginBottom: 18 }}>
          OS 2 MAIS PROCURADOS DO BRASIL
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, padding: 24, borderRadius: 28, background: C.card, border: `3px solid ${C.greenBright}` }}>
            <AnimatedFanSvg frame={frame} color={C.greenBright} type="table" size={145} />
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.greenBright }}>MESA · 40 CM · 126 W</div>
              <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1, marginTop: 4 }}>Arno Ultra Silence Force</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.muted, marginTop: 6 }}>52 dB · 84 m³/min · 3,1 kg</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, padding: 24, borderRadius: 28, background: C.card, border: `3px solid ${C.orange}` }}>
            <AnimatedFanSvg frame={frame} color={C.orange} type="pedestal" size={145} />
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.orange }}>COLUNA · 50 CM · 160 W</div>
              <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1, marginTop: 4 }}>Mondial Super Power</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.muted, marginTop: 6 }}>6 Veloc. · Controle · Timer</div>
            </div>
          </div>
        </div>
      </SceneBox>

      {/* SCENE 3 (14.8s–19.2s): 4x4 Tie Scoreboard */}
      <SceneBox frame={frame} fps={fps} startSec={14.8} endSec={19.2}>
        <div style={{ fontSize: 26, fontWeight: 900, color: C.orange, letterSpacing: 2, marginBottom: 14 }}>
          PLACAR DA FICHA TÉCNICA
        </div>
        <div style={{ fontSize: 132, fontWeight: 900, lineHeight: 1, letterSpacing: -4 }}>
          <span style={{ color: C.greenBright }}>4</span> × <span style={{ color: C.orange }}>4</span>
        </div>
        <div style={{ marginTop: 18, padding: '12px 30px', borderRadius: 999, background: C.card2, border: `2px solid ${C.blueLight}`, fontSize: 32, fontWeight: 900 }}>
          EMPATE TÉCNICO APERTADO! 🔥
        </div>
      </SceneBox>

      {/* SCENE 4 (19.2s–31.0s): Arno Silence Force Wins */}
      <SceneBox frame={frame} fps={fps} startSec={19.2} endSec={31.0}>
        {(() => {
          const lf = Math.max(0, frame - Math.round(19.2 * fps));
          const barArno = interpolate(lf, [15, 75], [0, 16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const barMondial = interpolate(lf, [15, 75], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5 }}>ONDE O ARNO VENCE ✓</div>
                <div style={{ fontSize: 48, fontWeight: 900 }}>SILÊNCIO + ECONOMIA</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[
                  { i: '🤫', v: '52 dB', s: 'Mais silencioso (vs 54 dB)' },
                  { i: '💨', v: '84 m³/min', s: 'Mais vento (vs 80)' },
                  { i: '🪶', v: '3,1 kg', s: 'Super leve (vs 6,5 kg)' },
                  { i: '⚡', v: '3,8 kWh/mês', s: 'Muito econômico!' },
                ].map((m) => (
                  <div key={m.v} style={{ padding: 20, borderRadius: 22, background: C.card, border: `2px solid ${C.greenBright}66` }}>
                    <div style={{ fontSize: 34 }}>{m.i}</div>
                    <div style={{ fontSize: 34, fontWeight: 900, color: C.greenBright }}>{m.v}</div>
                    <div style={{ fontSize: 19, fontWeight: 700, color: C.muted }}>{m.s}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: 20, borderRadius: 22, background: C.card2, border: '1.5px solid rgba(255,255,255,0.12)' }}>
                <div style={{ fontSize: 20, fontWeight: 900, marginBottom: 10 }}>CONSUMO NA CONTA DE LUZ (kWh/mês)</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
                  <span style={{ width: 130, fontSize: 20, fontWeight: 900, color: C.greenBright }}>Arno: 3,8</span>
                  <div style={{ flex: 1, height: 22, borderRadius: 99, background: '#1e293b', overflow: 'hidden' }}>
                    <div style={{ width: `${barArno}%`, height: '100%', background: C.greenBright }} />
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ width: 130, fontSize: 20, fontWeight: 800, color: C.orange }}>Mondial: 24</span>
                  <div style={{ flex: 1, height: 22, borderRadius: 99, background: '#1e293b', overflow: 'hidden' }}>
                    <div style={{ width: `${barMondial}%`, height: '100%', background: C.orange }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </SceneBox>

      {/* SCENE 5 (31.0s–39.2s): Mondial Super Power Wins */}
      <SceneBox frame={frame} fps={fps} startSec={31.0} endSec={39.2}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: C.orange, letterSpacing: 1.5 }}>RESPOSTA DO MONDIAL ✓</div>
          <div style={{ fontSize: 48, fontWeight: 900 }}>COLUNA + CONTROLE</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
          {[
            { i: '📏', t: 'Coluna alta até 1,30 m', s: 'Vento na altura da cama ou sofá' },
            { i: '🌀', t: 'Pás maiores de 50 cm', s: 'Mais área de ventilação (vs 40 cm)' },
            { i: '🎚️', t: '6 Velocidades', s: 'O dobro de ajustes (vs 3 do Arno)' },
            { i: '🎮', t: 'Controle Remoto + Timer', s: 'Desliga sozinho enquanto você dorme' },
          ].map((x) => (
            <div key={x.t} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px', borderRadius: 22, background: C.card, border: `2px solid ${C.orange}77` }}>
              <span style={{ fontSize: 40 }}>{x.i}</span>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: C.white }}>{x.t}</div>
                <div style={{ fontSize: 20, fontWeight: 600, color: C.muted }}>{x.s}</div>
              </div>
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 6 (39.2s–48.8s): Verdict & Poll CTA */}
      <SceneBox frame={frame} fps={fps} startSec={39.2} endSec={48.8}>
        <div style={{ fontSize: 44, fontWeight: 900, textAlign: 'center', marginBottom: 22 }}>
          QUAL SALVA O SEU VERÃO? 👇
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%' }}>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(29,155,74,0.18)', border: `3px solid ${C.greenBright}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright }}>🏆 SILÊNCIO + ECONOMIA</div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 4 }}>Arno Ultra Silence Force</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>52 dB · 84 m³/min · 3,8 kWh/mês</div>
          </div>
          <div style={{ padding: 26, borderRadius: 26, background: 'rgba(255,122,26,0.16)', border: `3px solid ${C.orange}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.orange }}>🎮 CONFORTO + COLUNA ALTA</div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 4 }}>Mondial Super Power 50 cm</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1', marginTop: 4 }}>Controle remoto · Timer · 6 velocidades</div>
          </div>
        </div>
      </SceneBox>

      <KineticCaptions />
    </AbsoluteFill>
  );
};
