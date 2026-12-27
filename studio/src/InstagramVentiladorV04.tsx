import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';

const { fontFamily } = loadFont('normal', {
  weights: ['500', '700', '800', '900'],
  subsets: ['latin'],
});

const FanGlyph: React.FC<{ color: string; type: 'table' | 'pedestal' }> = ({ color, type }) => (
  <svg width="165" height="190" viewBox="0 0 200 230">
    {type === 'table' ? (
      <>
        <rect x="88" y="150" width="24" height="44" rx="8" fill="#334155" />
        <ellipse cx="100" cy="202" rx="56" ry="14" fill="#1e293b" stroke={color} strokeWidth="4" />
      </>
    ) : (
      <>
        <rect x="92" y="135" width="16" height="72" rx="6" fill="#334155" />
        <ellipse cx="100" cy="212" rx="62" ry="12" fill="#1e293b" stroke={color} strokeWidth="4" />
      </>
    )}
    <circle cx="100" cy="88" r="76" fill="rgba(15,23,42,0.9)" stroke={color} strokeWidth="5.5" />
    {[0, 60, 120, 180, 240, 300].map((ang) => (
      <ellipse key={ang} cx="100" cy="48" rx="14" ry="32" fill={color} opacity="0.86" transform={`rotate(${ang} 100 88)`} />
    ))}
    <circle cx="100" cy="88" r="16" fill="#0f172a" stroke="#ffffff" strokeWidth="3.5" />
  </svg>
);

export const InstagramVentiladorV04: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: '#090f1a',
      fontFamily,
      color: '#ffffff',
      padding: '54px 56px 46px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    {/* Subtle V04 Grid */}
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
    <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ fontSize: 22, fontWeight: 900, color: '#4da3ff', letterSpacing: 1.5 }}>
          GUIA DE COMPRA · VENTILADOR
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.04, letterSpacing: -1.5, marginTop: 6 }}>
          Arno vs Mondial
        </div>
      </div>
      <div
        style={{
          padding: '12px 22px',
          borderRadius: 18,
          background: '#16233a',
          border: '2px solid #ff7a1a',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 900, color: '#ff7a1a', letterSpacing: 1 }}>PLACAR</div>
        <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1 }}>4 × 4</div>
      </div>
    </div>

    {/* Central 1080x1080 Safe Area — 2 Showroom Banners + Center Logo Divider */}
    <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Top Card: Arno */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 30,
          padding: '28px 34px',
          borderRadius: 30,
          background: '#111b2e',
          border: '3px solid #4ade80',
          boxShadow: '0 18px 44px rgba(0,0,0,0.45)',
        }}
      >
        <FanGlyph color="#4ade80" type="table" />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 999, background: 'rgba(74,222,128,0.16)', color: '#4ade80', fontSize: 18, fontWeight: 900 }}>
            🤫 SILÊNCIO + ECONOMIA
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 1.08, marginTop: 10 }}>
            Arno Ultra Silence Force
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: '#4ade80', marginTop: 8 }}>
            52 dB · 84 m³/min
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, color: '#94a3b8', marginTop: 6 }}>
            Mesa 40 cm · 3,1 kg · 3,8 kWh/mês
          </div>
        </div>
      </div>

      {/* Center ComparaDois Logo VS Divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div style={{ flex: 1, height: 2, background: 'rgba(148,163,184,0.22)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 20px', borderRadius: 999, background: '#16233a', border: '2px solid rgba(77,163,255,0.45)' }}>
          <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 34, height: 34, borderRadius: 8 }} />
          <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: 1.2, color: '#cbd5e1' }}>EMPATE TÉCNICO 4×4</span>
        </div>
        <div style={{ flex: 1, height: 2, background: 'rgba(148,163,184,0.22)' }} />
      </div>

      {/* Bottom Card: Mondial */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 30,
          padding: '28px 34px',
          borderRadius: 30,
          background: '#111b2e',
          border: '3px solid #ff7a1a',
          boxShadow: '0 18px 44px rgba(0,0,0,0.45)',
        }}
      >
        <FanGlyph color="#ff7a1a" type="pedestal" />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 999, background: 'rgba(255,122,26,0.16)', color: '#ff7a1a', fontSize: 18, fontWeight: 900 }}>
            🎮 CONTROLE + COLUNA 1,30 M
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 1.08, marginTop: 10 }}>
            Mondial Super Power
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: '#ff7a1a', marginTop: 8 }}>
            50 cm · 6 Velocidades
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, color: '#94a3b8', marginTop: 6 }}>
            Coluna 160 W · Controle Remoto · Timer
          </div>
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
      <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: 1, color: '#ffffff' }}>
        COMENTE: QUAL SALVA O SEU VERÃO? 👇
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 32, height: 32, borderRadius: 7 }} />
        <span style={{ fontSize: 24, fontWeight: 900, color: '#4da3ff' }}>comparadois.com.br</span>
      </div>
    </div>
  </AbsoluteFill>
);
