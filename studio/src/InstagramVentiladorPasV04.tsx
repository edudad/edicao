import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';

const { fontFamily } = loadFont('normal', {
  weights: ['500', '700', '800', '900'],
  subsets: ['latin'],
});

const RotorCardGlyph: React.FC<{ blades: number; color: string; size?: number }> = ({ blades, color, size = 148 }) => {
  const angles = Array.from({ length: blades }, (_, i) => (360 / blades) * i);
  const rx = blades <= 3 ? 21 : blades <= 6 ? 15 : 10.5;
  const ry = blades <= 3 ? 42 : 38;
  return (
    <svg width={size} height={size} viewBox="0 0 220 220">
      <circle cx="110" cy="110" r="96" fill="rgba(15,23,42,0.92)" stroke={color} strokeWidth="7" />
      {angles.map((ang) => (
        <ellipse key={ang} cx="110" cy="58" rx={rx} ry={ry} fill={color} opacity="0.88" transform={`rotate(${ang} 110 110)`} />
      ))}
      <circle cx="110" cy="110" r="24" fill="#090f1a" stroke="#ffffff" strokeWidth="4" />
      <text x="110" y="118" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900" fontFamily={fontFamily}>
        {blades}
      </text>
    </svg>
  );
};

export const InstagramVentiladorPasV04: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: '#090f1a',
      fontFamily,
      color: '#ffffff',
      padding: '54px 54px 46px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage:
          'linear-gradient(rgba(77,163,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(77,163,255,0.05) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }}
    />

    {/* Header */}
    <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ fontSize: 21, fontWeight: 900, color: '#4da3ff', letterSpacing: 1.8 }}>
        GUIA RÁPIDO · VENTILADORES
      </div>
      <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.0, letterSpacing: -2 }}>
        MAIS PÁS = MAIS VENTO? ⚠️
      </div>
      <div style={{ padding: '9px 26px', borderRadius: 999, background: '#ff7a1a', color: '#090f1a', fontSize: 24, fontWeight: 900 }}>
        3, 4, 5, 6 OU 9 PÁS: O QUE REALMENTE MUDA
      </div>
    </div>

    {/* Central 1080x1080 Safe Area: 3 Rotor Comparison Cards + Truth Banner */}
    <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', gap: 18 }}>
        {[
          { b: 3, title: '3 PÁS', sub: 'Força direta', desc: 'Teto / industrial\nMais barulho', c: '#ff7a1a' },
          { b: 6, title: '6 PÁS', sub: 'Favorito casa', desc: 'Vento suave\nIdeal p/ dormir', c: '#4ade80' },
          { b: 9, title: '9 PÁS', sub: 'Ex.: Arno', desc: 'Fluxo uniforme\nBaixa rotação', c: '#38bdf8' },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              flex: 1,
              padding: '24px 16px',
              borderRadius: 28,
              background: '#111b2e',
              border: `3px solid ${item.c}`,
              boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              textAlign: 'center',
            }}
          >
            <RotorCardGlyph blades={item.b} color={item.c} size={146} />
            <div style={{ fontSize: 34, fontWeight: 900, color: item.c }}>{item.title}</div>
            <div style={{ padding: '4px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', fontSize: 18, fontWeight: 800 }}>
              {item.sub}
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#cbd5e1', whiteSpace: 'pre-line', lineHeight: 1.35 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Truth Banner */}
      <div
        style={{
          padding: '22px 28px',
          borderRadius: 24,
          background: 'rgba(0,113,227,0.16)',
          border: '2.5px solid #4da3ff',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 900, color: '#4ade80' }}>
          ✓ O QUE REALMENTE MANDA NA FICHA TÉCNICA:
        </div>
        <div style={{ fontSize: 30, fontWeight: 900, color: '#ffffff', marginTop: 6 }}>
          💨 VAZÃO DE AR (m³/min)  +  🤫 RUÍDO (dB)
        </div>
      </div>
    </div>

    {/* Unified V04 Footer (Logo + comparadois.com.br, NO "ComparaDois ·") */}
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        borderTop: '1.5px solid rgba(148,163,184,0.18)',
        paddingTop: 22,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: 0.8, color: '#ffffff' }}>
        COMENTE: QUANTAS PÁS TEM O DA SUA CASA? 👇
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 32, height: 32, borderRadius: 7 }} />
        <span style={{ fontSize: 24, fontWeight: 900, color: '#4da3ff' }}>comparadois.com.br</span>
      </div>
    </div>
  </AbsoluteFill>
);
