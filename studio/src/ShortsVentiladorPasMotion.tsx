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
import wordsPas from '../public/ventilador_pas/voice_full.words.json';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

interface WordItem {
  word: string;
  start: number;
  end: number;
}
const WORDS = wordsPas as WordItem[];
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
  red: '#ef4444',
  white: '#ffffff',
  muted: '#94a3b8',
};

// Dynamic Multi-Blade Spinning Rotor SVG (supports 3, 4, 5, 6, 9 blades!)
const BladeRotorSvg: React.FC<{
  frame: number;
  blades: number;
  color: string;
  speed?: number;
  size?: number;
}> = ({ frame, blades, color, speed = 14, size = 250 }) => {
  const spin = (frame * speed) % 360;
  const angles = Array.from({ length: blades }, (_, i) => (360 / blades) * i);
  const rx = blades <= 3 ? 21 : blades <= 5 ? 17 : blades <= 6 ? 15 : 10.5;
  const ry = blades <= 3 ? 42 : blades <= 6 ? 39 : 38;
  return (
    <svg width={size} height={size} viewBox="0 0 220 220">
      <circle cx="110" cy="110" r="96" fill="rgba(15,23,42,0.88)" stroke={color} strokeWidth="6" />
      <circle cx="110" cy="110" r="76" fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="2.5" strokeDasharray="8 8" />
      <g transform={`rotate(${spin} 110 110)`}>
        {angles.map((ang) => (
          <ellipse
            key={ang}
            cx="110"
            cy="58"
            rx={rx}
            ry={ry}
            fill={color}
            opacity="0.86"
            transform={`rotate(${ang} 110 110)`}
          />
        ))}
      </g>
      <circle cx="110" cy="110" r="24" fill="#090f1a" stroke="#ffffff" strokeWidth="4" />
      <text x="110" y="118" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily={fontFamily}>
        {blades}
      </text>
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
  const sp = spring({ frame: local, fps, config: { damping: 14, stiffness: 175 } });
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

export const ShortsVentiladorPasMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gridY = (frame * 1.1) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, color: C.white, overflow: 'hidden' }}>
      <Audio src={staticFile('ventilador_pas/voice_full.mp3')} />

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
      <div style={{ position: 'absolute', top: 130, left: -120, width: 520, height: 520, borderRadius: '50%', background: C.blue, opacity: 0.15, filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', bottom: 260, right: -100, width: 500, height: 500, borderRadius: '50%', background: C.cyan, opacity: 0.14, filter: 'blur(90px)' }} />

      {/* Top Brand Pill */}
      <div style={{ position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 80 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 24px', borderRadius: 999, background: 'rgba(17,27,46,0.9)', border: '2px solid rgba(77,163,255,0.38)' }}>
          <Img src={staticFile(LOGO_IMG)} style={{ width: 30, height: 30, borderRadius: 7 }} />
          <span style={{ fontSize: 22, fontWeight: 900, color: C.white }}>comparadois.com.br</span>
        </div>
      </div>

      {/* SCENE 1 (0.0s–5.8s): 9 PÁS VS 3 PÁS HOOK */}
      <SceneBox frame={frame} fps={fps} startSec={0} endSec={5.8}>
        <div style={{ padding: '10px 24px', borderRadius: 999, background: C.orange, fontSize: 24, fontWeight: 900, marginBottom: 16 }}>
          ⚠️ PEGADINHA DO VENTILADOR
        </div>
        <div style={{ fontSize: 60, fontWeight: 900, textAlign: 'center', lineHeight: 1.05, letterSpacing: -1.5, marginBottom: 26 }}>
          <span style={{ color: C.cyan }}>9 PÁS</span> FAZ MAIS VENTO QUE <span style={{ color: C.orange }}>3 PÁS?</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <BladeRotorSvg frame={frame} blades={9} color={C.cyan} speed={10} size={220} />
            <div style={{ fontSize: 26, fontWeight: 900, color: C.cyan }}>9 PÁS</div>
          </div>
          <div style={{ width: 84, height: 84, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 900 }}>
            VS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <BladeRotorSvg frame={frame} blades={3} color={C.orange} speed={22} size={220} />
            <div style={{ fontSize: 26, fontWeight: 900, color: C.orange }}>3 PÁS</div>
          </div>
        </div>
      </SceneBox>

      {/* SCENE 2 (5.8s–15.4s): 3 PÁS */}
      <SceneBox frame={frame} fps={fps} startSec={5.8} endSec={15.4}>
        <BladeRotorSvg frame={frame} blades={3} color={C.orange} speed={24} size={260} />
        <div style={{ fontSize: 54, fontWeight: 900, color: C.orange, marginTop: 14 }}>3 PÁS · FORÇA DIRETA</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, width: '100%', marginTop: 22 }}>
          {[
            { i: '⚡', t: 'Gira Mais Rápido', s: 'Menos resistência no ar' },
            { i: '🎯', t: 'Vento Concentrado', s: 'Jato forte e direto' },
            { i: '🏭', t: 'Teto & Industrial', s: 'Clássico de alta potência' },
            { i: '🔊', t: 'Mais Barulho', s: 'Som mais forte no máximo' },
          ].map((x) => (
            <div key={x.t} style={{ padding: 20, borderRadius: 22, background: C.card, border: `2px solid ${C.orange}77` }}>
              <div style={{ fontSize: 32 }}>{x.i}</div>
              <div style={{ fontSize: 25, fontWeight: 900 }}>{x.t}</div>
              <div style={{ fontSize: 19, fontWeight: 600, color: C.muted }}>{x.s}</div>
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 3 (15.4s–21.0s): 4 E 5 PÁS */}
      <SceneBox frame={frame} fps={fps} startSec={15.4} endSec={21.0}>
        <div style={{ fontSize: 24, fontWeight: 900, color: C.blueLight, letterSpacing: 1.5, marginBottom: 14 }}>
          MEIO-TERMO EQUILIBRADO
        </div>
        <div style={{ display: 'flex', gap: 36, alignItems: 'center', marginBottom: 24 }}>
          <div style={{ textAlign: 'center' }}>
            <BladeRotorSvg frame={frame} blades={4} color={C.blueLight} speed={17} size={215} />
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blueLight, marginTop: 8 }}>4 PÁS</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <BladeRotorSvg frame={frame} blades={5} color={C.blueLight} speed={16} size={215} />
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blueLight, marginTop: 8 }}>5 PÁS</div>
          </div>
        </div>
        <div style={{ width: '100%', padding: 24, borderRadius: 24, background: C.card, border: `2.5px solid ${C.blueLight}`, textAlign: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 900 }}>Fluxo mais contínuo ✓</div>
          <div style={{ fontSize: 23, fontWeight: 600, color: C.muted, marginTop: 6 }}>
            Bom equilíbrio sem exigir demais do motor.
          </div>
        </div>
      </SceneBox>

      {/* SCENE 4 (21.0s–28.6s): 6 PÁS */}
      <SceneBox frame={frame} fps={fps} startSec={21.0} endSec={28.6}>
        <BladeRotorSvg frame={frame} blades={6} color={C.greenBright} speed={14} size={265} />
        <div style={{ fontSize: 52, fontWeight: 900, color: C.greenBright, marginTop: 14 }}>6 PÁS · FAVORITO PRA CASA</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%', marginTop: 20 }}>
          {[
            '🌬️ Corta o ar de forma mais suave e uniforme',
            '🏠 Espalha melhor o vento pelo quarto',
            '😴 Reduz o ruído incômodo na hora de dormir',
          ].map((b) => (
            <div key={b} style={{ padding: '18px 24px', borderRadius: 20, background: C.card, border: `2px solid ${C.greenBright}77`, fontSize: 25, fontWeight: 800 }}>
              {b}
            </div>
          ))}
        </div>
      </SceneBox>

      {/* SCENE 5 (28.6s–35.8s): 9 PÁS (ARNO) */}
      <SceneBox frame={frame} fps={fps} startSec={28.6} endSec={35.8}>
        <div style={{ padding: '8px 22px', borderRadius: 999, background: 'rgba(56,189,248,0.18)', border: `2px solid ${C.cyan}`, color: C.cyan, fontSize: 22, fontWeight: 900, marginBottom: 14 }}>
          EX.: MODELOS DE 9 PÁS DA ARNO
        </div>
        <BladeRotorSvg frame={frame} blades={9} color={C.cyan} speed={10} size={270} />
        <div style={{ fontSize: 50, fontWeight: 900, color: C.white, marginTop: 14, textAlign: 'center' }}>
          VENTO UNIFORME E SILENCIOSO
        </div>
        <div style={{ width: '100%', marginTop: 16, padding: 22, borderRadius: 22, background: C.card, border: `2px solid ${C.cyan}`, textAlign: 'center', fontSize: 24, fontWeight: 700, color: '#cbd5e1' }}>
          Mais área cortando o ar ao mesmo tempo, mantendo conforto mesmo em rotações menores!
        </div>
      </SceneBox>

      {/* SCENE 6 (35.8s–46.4s): A VERDADE — VAZÃO & DECIBÉIS */}
      <SceneBox frame={frame} fps={fps} startSec={35.8} endSec={46.4}>
        <div style={{ padding: '10px 26px', borderRadius: 999, background: C.red, fontSize: 26, fontWeight: 900, marginBottom: 14 }}>
          🚨 MAIS PÁS ≠ MAIS VENTO!
        </div>
        <div style={{ fontSize: 44, fontWeight: 900, textAlign: 'center', lineHeight: 1.1, marginBottom: 24 }}>
          Motor fraco + muita pá = <span style={{ color: C.orange }}>só peso e resistência!</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright, letterSpacing: 1.5, marginBottom: 14 }}>
          OLHE ESSES 2 NÚMEROS NA FICHA TÉCNICA ✓
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: '100%' }}>
          <div style={{ padding: 24, borderRadius: 24, background: 'rgba(29,155,74,0.18)', border: `3px solid ${C.greenBright}`, display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ fontSize: 48 }}>💨</span>
            <div>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.greenBright }}>Vazão de ar (m³/min)</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: '#cbd5e1' }}>Quanto maior, mais vento real ele entrega</div>
            </div>
          </div>
          <div style={{ padding: 24, borderRadius: 24, background: 'rgba(0,113,227,0.18)', border: `3px solid ${C.blueLight}`, display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ fontSize: 48 }}>🤫</span>
            <div>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.blueLight }}>Nível de ruído (dB)</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: '#cbd5e1' }}>Quanto menor, mais silencioso pra dormir</div>
            </div>
          </div>
        </div>
      </SceneBox>

      {/* SCENE 7 (46.4s–49.8s): INTERACTIVE POLL CTA */}
      <SceneBox frame={frame} fps={fps} startSec={46.4} endSec={49.8}>
        <div style={{ fontSize: 52, fontWeight: 900, textAlign: 'center', lineHeight: 1.08, marginBottom: 28 }}>
          QUANTAS PÁS TEM O DA SUA CASA? 👇
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18, width: '100%' }}>
          {[
            { n: '3 PÁS', c: C.orange },
            { n: '4 PÁS', c: C.blueLight },
            { n: '5 PÁS', c: C.blueLight },
            { n: '6 PÁS', c: C.greenBright },
            { n: '9 PÁS', c: C.cyan },
          ].map((p, idx) => (
            <div
              key={p.n}
              style={{
                padding: '18px 34px',
                borderRadius: 22,
                background: C.card,
                border: `3px solid ${p.c}`,
                fontSize: 34,
                fontWeight: 900,
                color: p.c,
                transform: `scale(${1 + Math.sin(frame / 5 + idx) * 0.05})`,
              }}
            >
              {p.n}
            </div>
          ))}
        </div>
      </SceneBox>

      <KineticCaptions />
    </AbsoluteFill>
  );
};
