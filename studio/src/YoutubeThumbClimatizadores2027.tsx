import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';

const { fontFamily } = loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['latin'],
});

export const YoutubeThumbClimatizadores2027: React.FC = () => (
  <AbsoluteFill
    style={{
      background: 'linear-gradient(135deg, #080E1E 0%, #0F172A 55%, #0B243B 100%)',
      fontFamily,
      color: '#FFFFFF',
      padding: '38px 46px',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      overflow: 'hidden',
    }}
  >
    {/* Subtle tech grid */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage:
          'linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    />
    <div style={{ position: 'absolute', right: -80, top: -80, width: 520, height: 520, borderRadius: '50%', background: '#06B6D4', opacity: 0.22, filter: 'blur(90px)' }} />

    {/* Left Text Block */}
    <div style={{ position: 'relative', zIndex: 2, width: 610, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, alignSelf: 'flex-start', padding: '8px 18px', borderRadius: 999, background: 'rgba(15,23,42,0.85)', border: '2px solid rgba(56,189,248,0.45)' }}>
        <Img src={staticFile('brand/logo_comparadois.png')} style={{ width: 26, height: 26, borderRadius: 6 }} />
        <span style={{ fontSize: 19, fontWeight: 900, color: '#38BDF8' }}>GUIA DEFINITIVO 2027</span>
      </div>

      <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2 }}>
        MELHORES <span style={{ color: '#4ADE80' }}>CLIMATIZADORES</span> DE AR
      </div>

      <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
        <div style={{ padding: '10px 20px', borderRadius: 14, background: '#F59E0B', color: '#080E1E', fontSize: 25, fontWeight: 900 }}>
          ❄️ GELA MESMO?
        </div>
        <div style={{ padding: '10px 20px', borderRadius: 14, background: '#2563EB', color: '#FFFFFF', fontSize: 25, fontWeight: 900 }}>
          DE 3L A 130L
        </div>
      </div>
    </div>

    {/* Right Product Trio Showcase */}
    <div style={{ position: 'relative', zIndex: 2, width: 520, height: 620, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Back Left: WAP 5 em 1 */}
      <div style={{ position: 'absolute', left: 0, top: 85, width: 210, height: 340, borderRadius: 24, background: '#FFFFFF', border: '4px solid #F59E0B', padding: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', transform: 'rotate(-7deg)', boxShadow: '0 20px 50px rgba(0,0,0,0.55)' }}>
        <Img src={staticFile('yt_melhores_climatizadores_2027/wap_clima_comfort.jpg')} style={{ width: '100%', height: 255, objectFit: 'contain' }} />
        <div style={{ background: '#F59E0B', color: '#0F172A', padding: '4px 12px', borderRadius: 99, fontSize: 18, fontWeight: 900 }}>WAP 9L · R$ 688</div>
      </div>
      {/* Back Right: Agratto 60L */}
      <div style={{ position: 'absolute', right: 0, top: 85, width: 210, height: 340, borderRadius: 24, background: '#FFFFFF', border: '4px solid #38BDF8', padding: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', transform: 'rotate(7deg)', boxShadow: '0 20px 50px rgba(0,0,0,0.55)' }}>
        <Img src={staticFile('yt_melhores_climatizadores_2027/agratto_clin_60.jpg')} style={{ width: '100%', height: 255, objectFit: 'contain' }} />
        <div style={{ background: '#0284C7', color: '#FFFFFF', padding: '4px 12px', borderRadius: 99, fontSize: 18, fontWeight: 900 }}>60L · R$ 727</div>
      </div>
      {/* Front Center: #1 Elgin */}
      <div style={{ position: 'relative', zIndex: 5, width: 255, height: 420, borderRadius: 28, background: '#FFFFFF', border: '5px solid #4ADE80', padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 26px 70px rgba(0,0,0,0.75)' }}>
        <div style={{ background: '#16A34A', color: '#FFFFFF', padding: '5px 16px', borderRadius: 99, fontSize: 18, fontWeight: 900 }}>🏆 #1 · NOTA 9,1</div>
        <Img src={staticFile('yt_melhores_climatizadores_2027/elgin_fce75br.jpg')} style={{ width: '100%', height: 295, objectFit: 'contain' }} />
        <div style={{ color: '#0F172A', fontSize: 22, fontWeight: 900 }}>ELGIN 7,5L · R$ 640</div>
      </div>
    </div>
  </AbsoluteFill>
);
