import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

export const YoutubeThumbCelulares2026: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#090f1a',
        fontFamily,
        padding: '44px 54px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 36,
        overflow: 'hidden',
      }}
    >
      {/* Subtle V04 Glow & Grid */}
      <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <defs>
          <pattern id="thumbGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#4da3ff" strokeOpacity="0.08" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill="url(#thumbGrid)" />
        <circle cx="140" cy="120" r="280" fill="#0071e3" opacity="0.22" />
        <circle cx="1080" cy="600" r="300" fill="#1d9b4a" opacity="0.22" />
      </svg>

      {/* Left Headline Column */}
      <div style={{ position: 'relative', zIndex: 10, flex: 1.05, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 42, height: 42, borderRadius: 10 }} />
          <span style={{ fontSize: 24, fontWeight: 900, color: '#93c5fd', letterSpacing: '0.02em' }}>
            comparadois.com.br
          </span>
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: '#ff7a1a',
            color: '#ffffff',
            padding: '10px 24px',
            borderRadius: RADIUS.pill,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: '0.01em',
          }}
        >
          ⚠️ GUIA DEFINITIVO · 6 MODELOS
        </div>

        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 0.94,
            letterSpacing: '-0.04em',
          }}
        >
          MELHORES
          <br />
          <span style={{ color: '#4ade80' }}>CUSTO-BENEFÍCIO</span>
          <br />
          DE 2026!
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: 'rgba(29,155,74,0.2)',
            border: '2.5px solid #1d9b4a',
            color: '#dcfce7',
            padding: '12px 24px',
            borderRadius: 18,
            fontSize: 26,
            fontWeight: 900,
          }}
        >
          ✓ DE R$ 1.202 ATÉ TOPO COMPACTO
        </div>
      </div>

      {/* Right Fanned 3-Phone Showroom Stage */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: 530,
          height: 580,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {/* Back Left: Galaxy A36 */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 90,
            width: 220,
            backgroundColor: '#111b2e',
            border: '3px solid #0071e3',
            borderRadius: 26,
            padding: 14,
            transform: 'rotate(-7deg)',
            boxShadow: '0 20px 44px rgba(0,0,0,0.45)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ width: '100%', height: 260, backgroundColor: '#ffffff', borderRadius: 18, padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Img src={staticFile('yt_melhores_celulares_2026/galaxy_a36.webp')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#ffffff' }}>Galaxy A36</div>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#4da3ff' }}>R$ 1.398</div>
        </div>

        {/* Back Right: Galaxy S24 */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 90,
            width: 220,
            backgroundColor: '#111b2e',
            border: '3px solid #ff7a1a',
            borderRadius: 26,
            padding: 14,
            transform: 'rotate(7deg)',
            boxShadow: '0 20px 44px rgba(0,0,0,0.45)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ width: '100%', height: 260, backgroundColor: '#ffffff', borderRadius: 18, padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Img src={staticFile('yt_melhores_celulares_2026/galaxy_s24.webp')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#ffffff' }}>Galaxy S24</div>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#ff7a1a' }}>Compacto</div>
        </div>

        {/* Center Hero: Galaxy A56 #1 */}
        <div
          style={{
            position: 'relative',
            zIndex: 20,
            width: 265,
            background: 'linear-gradient(160deg, #0d2b1c 0%, #111b2e 100%)',
            border: '4px solid #1d9b4a',
            borderRadius: 30,
            padding: 16,
            boxShadow: '0 26px 60px rgba(0,0,0,0.6)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              backgroundColor: '#1d9b4a',
              color: '#ffffff',
              padding: '6px 18px',
              borderRadius: RADIUS.pill,
              fontSize: 19,
              fontWeight: 900,
            }}
          >
            🏆 #1 ESCOLHA GERAL
          </div>
          <div style={{ width: '100%', height: 310, backgroundColor: '#ffffff', borderRadius: 20, padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Img src={staticFile('yt_melhores_celulares_2026/galaxy_a56.webp')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ fontSize: 27, fontWeight: 900, color: '#ffffff' }}>Galaxy A56 5G</div>
          <div style={{ fontSize: 34, fontWeight: 900, color: '#4ade80' }}>R$ 1.900</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
