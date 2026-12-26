import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { LIGHT, RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

export interface FeedLabProps {
  styleId: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
}

const DATA = {
  dolphinImg: 'byd_dolphin_vs_vw_tera/dolphin_mini.webp',
  teraImg: 'byd_dolphin_vs_vw_tera/vw_tera.jpg',
  logo: 'brand/logo_comparadois.png',
};

const FooterMark: React.FC<{ dark?: boolean; cta?: string }> = ({
  dark = false,
  cta = 'LEIA A LEGENDA E COMENTE SUA ESCOLHA',
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
    <div
      style={{
        fontSize: 19,
        fontWeight: 800,
        letterSpacing: '0.03em',
        color: dark ? '#e2e8f0' : '#0e1726',
      }}
    >
      👇 {cta}
    </div>
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <Img src={staticFile(DATA.logo)} style={{ width: 28, height: 28, borderRadius: 7 }} />
      <span
        style={{
          fontSize: 20,
          fontWeight: 800,
          color: dark ? '#93c5fd' : LIGHT.primary,
          letterSpacing: '-0.02em',
        }}
      >
        comparadois.com.br
      </span>
    </div>
  </div>
);

export const FeedDesignLab10: React.FC<FeedLabProps> = ({ styleId }) => {
  /* =========================================================================
   * V01 — EDITORIAL BENTO GRID (Apple / Tech Magazine Clean)
   * ========================================================================= */
  if (styleId === 1) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#eef2f8',
          fontFamily,
          padding: 36,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        {/* Top Row: Title Bento + Big -72% Bento */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: 18 }}>
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 30,
              padding: '30px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '2px solid #dbe4f2',
            }}
          >
            <div style={{ fontSize: 19, fontWeight: 800, color: LIGHT.primary, letterSpacing: '0.06em' }}>
              CUSTO REAL · 1.000 KM
            </div>
            <div style={{ fontSize: 52, fontWeight: 900, color: '#0e1726', lineHeight: 1.0, letterSpacing: '-0.03em' }}>
              Elétrico vs
              <br />
              Combustão
            </div>
          </div>
          <div
            style={{
              backgroundColor: '#1d9b4a',
              borderRadius: 30,
              padding: '26px 24px',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.04em' }}>-72%</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#dcfce7', marginTop: 8 }}>
              MAIS BARATO
              <br />
              NO ELÉTRICO
            </div>
          </div>
        </div>

        {/* Middle Row: Full-Bleed Car Photo Bento Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, flex: 1 }}>
          {/* Dolphin Mini */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 30,
              overflow: 'hidden',
              border: '3px solid #1d9b4a',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ height: 320, position: 'relative', overflow: 'hidden' }}>
              <Img
                src={staticFile(DATA.dolphinImg)}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  backgroundColor: '#1d9b4a',
                  color: '#ffffff',
                  padding: '7px 16px',
                  borderRadius: RADIUS.pill,
                  fontSize: 17,
                  fontWeight: 900,
                }}
              >
                ⚡ ELÉTRICO
              </div>
            </div>
            <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1, justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#0e1726' }}>BYD Dolphin Mini</div>
                <div style={{ fontSize: 52, fontWeight: 900, color: '#1d9b4a', lineHeight: 1.05, marginTop: 4 }}>
                  R$ 138
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#64748b' }}>para rodar 1.000 km</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ backgroundColor: '#eaf8ef', color: '#0f5a2a', padding: '10px 14px', borderRadius: 14, fontSize: 20, fontWeight: 800 }}>
                  ✓ 65,5 km/l eq. cidade
                </div>
                <div style={{ backgroundColor: '#f1f5f9', color: '#334155', padding: '10px 14px', borderRadius: 14, fontSize: 19, fontWeight: 700 }}>
                  57,4 km/l eq. estrada
                </div>
              </div>
            </div>
          </div>

          {/* VW Tera */}
          <div
            style={{
              backgroundColor: '#0e1726',
              borderRadius: 30,
              overflow: 'hidden',
              border: '2px solid #1e293b',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ height: 320, position: 'relative', overflow: 'hidden' }}>
              <Img
                src={staticFile(DATA.teraImg)}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  backgroundColor: '#ff7a1a',
                  color: '#ffffff',
                  padding: '7px 16px',
                  borderRadius: RADIUS.pill,
                  fontSize: 17,
                  fontWeight: 900,
                }}
              >
                ⛽ COMBUSTÃO
              </div>
            </div>
            <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1, justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#ffffff' }}>VW Tera 200 TSI</div>
                <div style={{ fontSize: 52, fontWeight: 900, color: '#ff7a1a', lineHeight: 1.05, marginTop: 4 }}>
                  R$ 489
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#94a3b8' }}>para rodar 1.000 km</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff', padding: '10px 14px', borderRadius: 14, fontSize: 20, fontWeight: 800 }}>
                  12,2 km/l na cidade
                </div>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#cbd5e1', padding: '10px 14px', borderRadius: 14, fontSize: 19, fontWeight: 700 }}>
                  128 cv · 5 lug. · 350 L
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Savings Strip + Footer */}
        <div
          style={{
            backgroundColor: LIGHT.primary,
            borderRadius: 24,
            padding: '18px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#ffffff',
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 800 }}>ECONOMIA A CADA 1.000 KM</span>
          <span style={{ fontSize: 36, fontWeight: 900 }}>R$ 351 NO BOLSO</span>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: 24, padding: '14px 24px', border: '2px solid #dbe4f2' }}>
          <FooterMark cta="ELÉTRICO OU COMBUSTÃO? COMENTA!" />
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V02 — DIAGONAL SPLIT-SCREEN CLASH (Dinâmico / Esportivo)
   * ========================================================================= */
  if (styleId === 2) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#0b4a94', fontFamily, overflow: 'hidden' }}>
        {/* Top-Left Diagonal White Wedge */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#f8fafc',
            clipPath: 'polygon(0 0, 100% 0, 100% 42%, 0 60%)',
          }}
        />
        {/* Diagonal Accent Line */}
        <svg width="1080" height="1350" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <line x1="0" y1="810" x2="1080" y2="567" stroke="#0071e3" strokeWidth="10" />
        </svg>

        {/* Top Half: Electric Winner */}
        <div style={{ position: 'relative', zIndex: 10, padding: '40px 44px 0 44px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                backgroundColor: '#1d9b4a',
                color: '#ffffff',
                padding: '9px 22px',
                borderRadius: RADIUS.pill,
                fontSize: 21,
                fontWeight: 900,
              }}
            >
              ⚡ ELÉTRICO · -72% CUSTO
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#64748b' }}>CUSTO POR 1.000 KM</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 28, marginTop: 26 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 44, fontWeight: 900, color: '#0e1726', lineHeight: 1.02 }}>
                BYD DOLPHIN MINI
              </div>
              <div style={{ fontSize: 82, fontWeight: 900, color: '#1d9b4a', lineHeight: 1.0, letterSpacing: '-0.04em', marginTop: 8 }}>
                R$ 138
              </div>
              <div style={{ fontSize: 23, fontWeight: 800, color: '#334155', marginTop: 8 }}>
                65,5 km/l eq. na cidade
              </div>
            </div>
            <div
              style={{
                width: 440,
                height: 290,
                borderRadius: 28,
                overflow: 'hidden',
                border: '4px solid #1d9b4a',
                boxShadow: '0 20px 44px rgba(14,23,38,0.18)',
                flexShrink: 0,
              }}
            >
              <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>

        {/* Center Official Logo on Diagonal */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 688,
            transform: 'translate(-50%, -50%)',
            zIndex: 30,
            width: 150,
            height: 150,
            borderRadius: 999,
            backgroundColor: '#0e1726',
            border: '7px solid #ffffff',
            boxShadow: '0 18px 44px rgba(0,0,0,0.42)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Img src={staticFile(DATA.logo)} style={{ width: 130, height: 130, objectFit: 'contain' }} />
        </div>

        {/* Bottom Half: Combustion */}
        <div
          style={{
            position: 'absolute',
            left: 44,
            right: 44,
            top: 760,
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <div
              style={{
                width: 440,
                height: 290,
                borderRadius: 28,
                overflow: 'hidden',
                border: '4px solid #ff7a1a',
                boxShadow: '0 20px 44px rgba(0,0,0,0.35)',
                flexShrink: 0,
              }}
            >
              <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: '#ff7a1a',
                  color: '#ffffff',
                  padding: '8px 20px',
                  borderRadius: RADIUS.pill,
                  fontSize: 20,
                  fontWeight: 900,
                  marginBottom: 10,
                }}
              >
                ⛽ COMBUSTÃO
              </div>
              <div style={{ fontSize: 42, fontWeight: 900, color: '#ffffff', lineHeight: 1.02 }}>
                VW TERA 200 TSI
              </div>
              <div style={{ fontSize: 82, fontWeight: 900, color: '#ff7a1a', lineHeight: 1.0, letterSpacing: '-0.04em', marginTop: 6 }}>
                R$ 489
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#dbeafe', marginTop: 8 }}>
                12,2 km/l · 128 cv · 350 L
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#0e1726',
              borderRadius: 24,
              padding: '16px 26px',
              border: '2px solid rgba(255,255,255,0.18)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ fontSize: 23, fontWeight: 900, color: '#4ade80' }}>ECONOMIA: R$ 351 / 1.000 KM</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Img src={staticFile(DATA.logo)} style={{ width: 28, height: 28, borderRadius: 7 }} />
              <span style={{ fontSize: 20, fontWeight: 800, color: '#93c5fd' }}>comparadois.com.br</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V03 — BIG NUMBERS INFOGRAPHIC (Data-First / Vertical Bar Chart Hero)
   * ========================================================================= */
  if (styleId === 3) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#ffffff',
          fontFamily,
          padding: '44px 48px 36px 48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Clean Header */}
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: '#edf3fc',
              color: LIGHT.primary,
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
              fontSize: 21,
              fontWeight: 900,
              letterSpacing: '0.05em',
              marginBottom: 14,
            }}
          >
            QUANTO CUSTA RODAR 1.000 KM?
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, color: '#0e1726', lineHeight: 1.02, letterSpacing: '-0.03em' }}>
            Elétrico economiza{' '}
            <span style={{ color: '#1d9b4a' }}>R$ 351</span>
            <br />a cada 1.000 km rodados
          </div>
        </div>

        {/* Visual Bar Chart Comparison Stage */}
        <div
          style={{
            backgroundColor: '#f8fafc',
            borderRadius: 36,
            border: '2px solid #e2e8f0',
            padding: '34px 44px 28px 44px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 56,
            alignItems: 'end',
            height: 770,
          }}
        >
          {/* Bar 1: Dolphin Mini (Short Green Bar) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 260,
                height: 170,
                borderRadius: 24,
                overflow: 'hidden',
                border: '3px solid #1d9b4a',
                boxShadow: '0 14px 30px rgba(29,155,74,0.16)',
              }}
            >
              <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, color: '#1d9b4a', lineHeight: 1 }}>R$ 138</div>
            <div
              style={{
                width: '100%',
                height: 125,
                backgroundColor: '#1d9b4a',
                borderRadius: '24px 24px 12px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900 }}>-72%</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#dcfce7' }}>65,5 km/l eq.</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 25, fontWeight: 900, color: '#0e1726' }}>BYD Dolphin Mini</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: '#1d9b4a' }}>⚡ 100% Elétrico</div>
            </div>
          </div>

          {/* Bar 2: VW Tera (Tall Orange Bar) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 260,
                height: 170,
                borderRadius: 24,
                overflow: 'hidden',
                border: '3px solid #ff7a1a',
                boxShadow: '0 14px 30px rgba(255,122,26,0.18)',
              }}
            >
              <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, color: '#ea580c', lineHeight: 1 }}>R$ 489</div>
            <div
              style={{
                width: '100%',
                height: 360,
                backgroundColor: '#ff7a1a',
                borderRadius: '24px 24px 12px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                gap: 8,
              }}
            >
              <div style={{ fontSize: 34, fontWeight: 900 }}>3,5× MAIS</div>
              <div style={{ fontSize: 21, fontWeight: 800, color: '#ffedd5' }}>12,2 km/l na cidade</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: '#ffedd5' }}>128 cv · 5 lug. · 350 L</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 25, fontWeight: 900, color: '#0e1726' }}>VW Tera 200 TSI</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: '#ea580c' }}>⛽ Combustão Flex</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: 20 }}>
          <FooterMark cta="SALVE ESSE GRÁFICO ANTES DE TROCAR DE CARRO" />
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V04 — DARK TECH SHOWROOM (Premium Automotivo / Wide Full-Bleed Banners)
   * ========================================================================= */
  if (styleId === 4) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#090f1a',
          fontFamily,
          padding: '38px 40px 32px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        {/* Minimalist Premium Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: '#4da3ff', letterSpacing: '0.08em' }}>
              TESTE DE CUSTO · 1.000 KM
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em' }}>
              Elétrico vs Combustão
            </div>
          </div>
          <div
            style={{
              backgroundColor: '#1d9b4a',
              color: '#ffffff',
              padding: '12px 22px',
              borderRadius: 18,
              textAlign: 'right',
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800, color: '#dcfce7' }}>ECONOMIA</div>
            <div style={{ fontSize: 32, fontWeight: 900, lineHeight: 1 }}>R$ 351</div>
          </div>
        </div>

        {/* Banner 1: Dolphin Mini Full-Width Showroom Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 30,
            overflow: 'hidden',
            position: 'relative',
            border: '3px solid #1d9b4a',
          }}
        >
          <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(9,15,26,0.92) 0%, rgba(9,15,26,0.55) 48%, rgba(9,15,26,0.08) 100%)',
              padding: '32px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                alignSelf: 'flex-start',
                backgroundColor: '#1d9b4a',
                color: '#ffffff',
                padding: '7px 18px',
                borderRadius: RADIUS.pill,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              ⚡ ELÉTRICO · 72% MAIS BARATO
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#ffffff' }}>BYD Dolphin Mini</div>
              <div style={{ fontSize: 74, fontWeight: 900, color: '#4ade80', lineHeight: 1.0, letterSpacing: '-0.03em' }}>
                R$ 138
              </div>
              <div style={{ fontSize: 21, fontWeight: 700, color: '#e2e8f0', marginTop: 6 }}>
                65,5 km/l eq. cidade · 57,4 km/l estrada
              </div>
            </div>
          </div>
        </div>

        {/* Thin Center VS Strip with Official Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,0.16)' }} />
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: '#16233a',
              border: '2px solid #0071e3',
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
            }}
          >
            <Img src={staticFile(DATA.logo)} style={{ width: 34, height: 34, borderRadius: 8 }} />
            <span style={{ fontSize: 20, fontWeight: 900, color: '#ffffff', letterSpacing: '0.04em' }}>
              DUELO POR 1.000 KM
            </span>
          </div>
          <div style={{ flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,0.16)' }} />
        </div>

        {/* Banner 2: VW Tera Full-Width Showroom Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 30,
            overflow: 'hidden',
            position: 'relative',
            border: '2px solid rgba(255,122,26,0.75)',
          }}
        >
          <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(9,15,26,0.92) 0%, rgba(9,15,26,0.55) 48%, rgba(9,15,26,0.08) 100%)',
              padding: '32px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                alignSelf: 'flex-start',
                backgroundColor: '#ff7a1a',
                color: '#ffffff',
                padding: '7px 18px',
                borderRadius: RADIUS.pill,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              ⛽ COMBUSTÃO · 1.0 TURBO
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#ffffff' }}>VW Tera High 200 TSI</div>
              <div style={{ fontSize: 74, fontWeight: 900, color: '#ff7a1a', lineHeight: 1.0, letterSpacing: '-0.03em' }}>
                R$ 489
              </div>
              <div style={{ fontSize: 21, fontWeight: 700, color: '#e2e8f0', marginTop: 6 }}>
                12,2 km/l cidade · 128 cv · 5 lug. · 350 L
              </div>
            </div>
          </div>
        </div>

        <FooterMark dark cta="QUAL VOCÊ COLOCAVA NA GARAGEM?" />
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V05 — SWISS POSTER MINIMALIST (Tipografia Gigante / Grid Editorial)
   * ========================================================================= */
  if (styleId === 5) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#ffffff', fontFamily, display: 'flex', flexDirection: 'column' }}>
        {/* Giant Solid Brand Blue Swiss Header */}
        <div style={{ backgroundColor: LIGHT.primary, padding: '44px 48px 36px 48px', color: '#ffffff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: '0.1em', color: '#dbeafe' }}>
              ELÉTRICO VS COMBUSTÃO · 1.000 KM
            </span>
            <Img src={staticFile(DATA.logo)} style={{ width: 42, height: 42, borderRadius: 10 }} />
          </div>
          <div style={{ fontSize: 88, fontWeight: 900, lineHeight: 0.94, letterSpacing: '-0.04em' }}>
            R$ 138 <span style={{ color: '#93c5fd', fontSize: 54 }}>VS</span> R$ 489
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#dbeafe', marginTop: 14 }}>
            O carro elétrico custa <strong style={{ color: '#ffffff' }}>72% menos</strong> para rodar todo dia.
          </div>
        </div>

        {/* Hairline Swiss Grid: Photos */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '3px solid #0e1726' }}>
          <div style={{ padding: '26px 32px', borderRight: '3px solid #0e1726' }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#1d9b4a', marginBottom: 8 }}>01 · ELÉTRICO</div>
            <div style={{ fontSize: 30, fontWeight: 900, color: '#0e1726', marginBottom: 14 }}>BYD Dolphin Mini</div>
            <div style={{ height: 230, borderRadius: 16, overflow: 'hidden' }}>
              <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div style={{ padding: '26px 32px' }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#ff7a1a', marginBottom: 8 }}>02 · COMBUSTÃO</div>
            <div style={{ fontSize: 30, fontWeight: 900, color: '#0e1726', marginBottom: 14 }}>VW Tera 200 TSI</div>
            <div style={{ height: 230, borderRadius: 16, overflow: 'hidden' }}>
              <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>

        {/* Structured Typographic Table */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {[
            { label: 'CUSTO 1.000 KM', l: 'R$ 138 ✓', r: 'R$ 489', winL: true },
            { label: 'CONSUMO CIDADE', l: '65,5 km/l eq. ✓', r: '12,2 km/l', winL: true },
            { label: 'POTÊNCIA / 0–100', l: '75 cv · 14,9 s', r: '128 cv · 9,8 s ✓', winL: false },
            { label: 'ESPAÇO / MALAS', l: '4 lug. · 230 L', r: '5 lug. · 350 L ✓', winL: false },
          ].map((row, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                display: 'grid',
                gridTemplateColumns: '1fr 0.72fr 1fr',
                alignItems: 'center',
                borderBottom: '2px solid #e2e8f0',
                padding: '0 32px',
              }}
            >
              <div style={{ fontSize: 27, fontWeight: 900, color: row.winL ? '#1d9b4a' : '#334155' }}>{row.l}</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#64748b', textAlign: 'center', letterSpacing: '0.04em' }}>
                {row.label}
              </div>
              <div style={{ fontSize: 27, fontWeight: 900, color: !row.winL ? '#0b4a94' : '#334155', textAlign: 'right' }}>
                {row.r}
              </div>
            </div>
          ))}
        </div>

        {/* Minimalist Footer */}
        <div style={{ padding: '22px 40px', backgroundColor: '#f8fafc' }}>
          <FooterMark cta="ECONOMIA DE R$ 351 POR 1.000 KM · SALVE ESTE POST" />
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V06 — RECIBO DO BOLSO (Criativo / Viral Social Media Receipt)
   * ========================================================================= */
  if (styleId === 6) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: LIGHT.heroBg,
          fontFamily,
          padding: '44px 56px 36px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ textAlign: 'center', color: '#ffffff' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#93c5fd', letterSpacing: '0.06em' }}>
            A CONTA QUE NINGUÉM FAZ NA HORA DE COMPRAR
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1.04, marginTop: 6 }}>
            Quanto sai rodar 1.000 km?
          </div>
        </div>

        {/* White Receipt / Ticket Card */}
        <div
          style={{
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: 34,
            padding: '34px 36px',
            boxShadow: '0 28px 64px rgba(0,0,0,0.38)',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {/* Side-by-side car photos */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ height: 190, borderRadius: 20, overflow: 'hidden', border: '3px solid #1d9b4a' }}>
                <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0e1726', marginTop: 10 }}>BYD Dolphin Mini</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#1d9b4a' }}>⚡ ELÉTRICO</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ height: 190, borderRadius: 20, overflow: 'hidden', border: '3px solid #ff7a1a' }}>
                <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0e1726', marginTop: 10 }}>VW Tera 200 TSI</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#ea580c' }}>⛽ COMBUSTÃO</div>
            </div>
          </div>

          {/* Perforated Dashed Divider */}
          <div style={{ borderTop: '3px dashed #cbd5e1', margin: '2px 0' }} />

          {/* Receipt Line Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 23, fontWeight: 800, color: '#0e1726' }}>⛽ Rodar 1.000 km (Combustão)</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: '#64748b' }}>VW Tera · 12,2 km/l na cidade</div>
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#ea580c' }}>R$ 489</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 23, fontWeight: 800, color: '#0e1726' }}>⚡ Rodar 1.000 km (Elétrico)</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: '#64748b' }}>Dolphin Mini · 65,5 km/l equiv.</div>
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#1d9b4a' }}>R$ 138</div>
            </div>
          </div>

          <div style={{ borderTop: '3px dashed #cbd5e1', margin: '2px 0' }} />

          {/* Big Savings Stamp */}
          <div
            style={{
              backgroundColor: '#eaf8ef',
              border: '3px solid #1d9b4a',
              borderRadius: 22,
              padding: '20px 26px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#0f5a2a' }}>ECONOMIA A CADA 1.000 KM</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#166534' }}>72% mais barato no elétrico</div>
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#1d9b4a' }}>R$ 351</div>
          </div>

          <div style={{ textAlign: 'center', fontSize: 19, fontWeight: 700, color: '#475569' }}>
            Na estrada, o Tera vence em potência (128 cv), 5 lugares e porta-malas (350 L).
          </div>
        </div>

        <FooterMark dark cta="SALVE ESSA CONTA E MANDA PRA QUEM TÁ EM DÚVIDA" />
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V07 — HORIZONTAL STACKED VERSUS CARDS (Mobile-First Feed Native)
   * ========================================================================= */
  if (styleId === 7) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#f3f6fb',
          fontFamily,
          padding: '40px 40px 32px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Clean Headline */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT.primary, letterSpacing: '0.06em' }}>
            ELÉTRICO VS COMBUSTÃO
          </div>
          <div style={{ fontSize: 50, fontWeight: 900, color: '#0e1726', lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            Custo para rodar 1.000 km
          </div>
        </div>

        {/* Stacked Horizontal Cards with Center VS Bridge */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 26 }}>
          {/* Card 1: Dolphin Mini (Winner) */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 32,
              border: '3.5px solid #1d9b4a',
              padding: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 26,
              boxShadow: '0 16px 36px rgba(29,155,74,0.12)',
            }}
          >
            <div style={{ width: 390, height: 290, borderRadius: 24, overflow: 'hidden', flexShrink: 0 }}>
              <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: '#1d9b4a',
                  color: '#ffffff',
                  padding: '6px 16px',
                  borderRadius: RADIUS.pill,
                  fontSize: 17,
                  fontWeight: 900,
                }}
              >
                ⚡ ELÉTRICO · -72% CUSTO
              </div>
              <div style={{ fontSize: 34, fontWeight: 900, color: '#0e1726', lineHeight: 1.05 }}>BYD Dolphin Mini</div>
              <div style={{ fontSize: 64, fontWeight: 900, color: '#1d9b4a', lineHeight: 1 }}>R$ 138</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#334155' }}>
                ✓ 65,5 km/l eq. cidade
                <br />✓ Economia de R$ 351 / 1.000 km
              </div>
            </div>
          </div>

          {/* Centered Official ComparaDois Logo Bridging Cards */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 20,
              width: 112,
              height: 112,
              borderRadius: 999,
              backgroundColor: '#0e1726',
              border: '5px solid #0071e3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
              overflow: 'hidden',
            }}
          >
            <Img src={staticFile(DATA.logo)} style={{ width: 96, height: 96, objectFit: 'contain' }} />
          </div>

          {/* Card 2: VW Tera */}
          <div
            style={{
              backgroundColor: '#0b4a94',
              borderRadius: 32,
              padding: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 26,
              boxShadow: '0 18px 40px rgba(11,74,148,0.22)',
            }}
          >
            <div style={{ width: 390, height: 290, borderRadius: 24, overflow: 'hidden', flexShrink: 0 }}>
              <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: '#ff7a1a',
                  color: '#ffffff',
                  padding: '6px 16px',
                  borderRadius: RADIUS.pill,
                  fontSize: 17,
                  fontWeight: 900,
                }}
              >
                ⛽ COMBUSTÃO · 1.0 TURBO
              </div>
              <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff', lineHeight: 1.05 }}>VW Tera 200 TSI</div>
              <div style={{ fontSize: 64, fontWeight: 900, color: '#ff7a1a', lineHeight: 1 }}>R$ 489</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#dbeafe' }}>
                • 12,2 km/l na cidade
                <br />• 128 cv · 5 lug. · 350 L malas
              </div>
            </div>
          </div>
        </div>

        {/* Footer Card */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: 24, padding: '16px 24px', border: '2px solid #dbe4f2' }}>
          <FooterMark cta="COMENTE: QUAL VOCÊ ESCOLHE HOJE?" />
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V08 — MAGAZINE COVER (Capa Editorial de Revista Automotiva)
   * ========================================================================= */
  if (styleId === 8) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#0e1726', fontFamily, display: 'flex', flexDirection: 'column' }}>
        {/* Magazine Masthead */}
        <div
          style={{
            padding: '28px 44px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid rgba(255,255,255,0.14)',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <Img src={staticFile(DATA.logo)} style={{ width: 38, height: 38, borderRadius: 9 }} />
            <span style={{ fontSize: 24, fontWeight: 900, color: '#ffffff', letterSpacing: '0.02em' }}>
              comparadois.com.br
            </span>
          </div>
          <span style={{ fontSize: 19, fontWeight: 800, color: '#93c5fd', letterSpacing: '0.08em' }}>
            ESPECIAL CARROS · 2026
          </span>
        </div>

        {/* Edge-to-Edge Split Photography Hero (Zero Borders!) */}
        <div style={{ height: 760, display: 'grid', gridTemplateColumns: '1fr 1fr', position: 'relative' }}>
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(14,23,38,0.15) 0%, rgba(14,23,38,0.88) 100%)',
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 900, color: '#4ade80' }}>⚡ ELÉTRICO</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff' }}>Dolphin Mini</div>
              <div style={{ fontSize: 64, fontWeight: 900, color: '#4ade80', lineHeight: 1 }}>R$ 138</div>
            </div>
          </div>

          <div style={{ position: 'relative', overflow: 'hidden', borderLeft: '4px solid #ffffff' }}>
            <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(14,23,38,0.15) 0%, rgba(14,23,38,0.88) 100%)',
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                textAlign: 'right',
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 900, color: '#fb923c' }}>⛽ COMBUSTÃO</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff' }}>VW Tera TSI</div>
              <div style={{ fontSize: 64, fontWeight: 900, color: '#fb923c', lineHeight: 1 }}>R$ 489</div>
            </div>
          </div>

          {/* Magazine Headline Floating Top Center */}
          <div
            style={{
              position: 'absolute',
              top: 28,
              left: 44,
              right: 44,
              backgroundColor: 'rgba(14,23,38,0.86)',
              border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: 22,
              padding: '18px 26px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 42, fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
              CUSTO REAL PARA RODAR 1.000 KM
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Editorial Data Strip */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#ffffff',
            padding: '32px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            <div style={{ backgroundColor: '#eaf8ef', borderRadius: 22, padding: '20px 18px', border: '2px solid #1d9b4a' }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#0f5a2a' }}>ECONOMIA REAL</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: '#1d9b4a', marginTop: 4 }}>R$ 351</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#166534', marginTop: 4 }}>72% mais barato por 1.000 km</div>
            </div>

            <div style={{ backgroundColor: '#edf3fc', borderRadius: 22, padding: '20px 18px', border: '2px solid #0071e3' }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#0b4a94' }}>NA CIDADE</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#0071e3', marginTop: 4 }}>65,5 km/l</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#334155', marginTop: 4 }}>equiv. vs 12,2 km/l do Tera</div>
            </div>

            <div style={{ backgroundColor: '#fff7ed', borderRadius: 22, padding: '20px 18px', border: '2px solid #ff7a1a' }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#9a3412' }}>NA ESTRADA</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#ea580c', marginTop: 4 }}>128 cv</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#7c2d12', marginTop: 4 }}>Tera vence: 5 lug. e 350 L</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#0e1726',
              color: '#ffffff',
              borderRadius: 20,
              padding: '18px 28px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 23, fontWeight: 900 }}>👇 HOJE VOCÊ VAI DE ELÉTRICO OU COMBUSTÃO?</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#93c5fd' }}>LEIA A LEGENDA</span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V09 — VIBRANT SOLID COLOR POP (Modern Social / High Stopping Power)
   * ========================================================================= */
  if (styleId === 9) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: LIGHT.primary,
          fontFamily,
          padding: '44px 44px 36px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        {/* Solid Decorative Circles */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -120,
            width: 380,
            height: 380,
            borderRadius: 999,
            backgroundColor: '#0b4a94',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -140,
            left: -120,
            width: 420,
            height: 420,
            borderRadius: 999,
            backgroundColor: '#0b4a94',
          }}
        />

        {/* High-Impact Headline */}
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: '#ff7a1a',
              color: '#ffffff',
              padding: '10px 28px',
              borderRadius: RADIUS.pill,
              fontSize: 25,
              fontWeight: 900,
              transform: 'rotate(-1.5deg)',
              marginBottom: 14,
              boxShadow: '0 10px 24px rgba(0,0,0,0.2)',
            }}
          >
            -72% PARA RODAR 1.000 KM ⚡
          </div>
          <div style={{ fontSize: 60, fontWeight: 900, color: '#ffffff', lineHeight: 0.98, letterSpacing: '-0.03em' }}>
            ELÉTRICO OU
            <br />
            COMBUSTÃO?
          </div>
        </div>

        {/* Two Elevated Polaroid-Style Solid White Cards */}
        <div style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center' }}>
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 34,
              padding: '20px 20px 26px 20px',
              transform: 'rotate(-2deg)',
              boxShadow: '0 24px 50px rgba(7,26,54,0.34)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ height: 280, borderRadius: 24, overflow: 'hidden', position: 'relative' }}>
              <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div
                style={{
                  position: 'absolute',
                  bottom: 12,
                  right: 12,
                  backgroundColor: '#1d9b4a',
                  color: '#ffffff',
                  padding: '8px 18px',
                  borderRadius: 16,
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                R$ 138
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 30, fontWeight: 900, color: '#0e1726' }}>Dolphin Mini</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#1d9b4a', marginTop: 4 }}>
                ⚡ 65,5 km/l eq. cidade
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 34,
              padding: '20px 20px 26px 20px',
              transform: 'rotate(2deg)',
              boxShadow: '0 24px 50px rgba(7,26,54,0.34)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ height: 280, borderRadius: 24, overflow: 'hidden', position: 'relative' }}>
              <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div
                style={{
                  position: 'absolute',
                  bottom: 12,
                  right: 12,
                  backgroundColor: '#0e1726',
                  color: '#ffffff',
                  padding: '8px 18px',
                  borderRadius: 16,
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                R$ 489
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 30, fontWeight: 900, color: '#0e1726' }}>VW Tera TSI</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#ea580c', marginTop: 4 }}>
                ⛽ 12,2 km/l · 128 cv
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Punchy Savings Pill + Unified Footer */}
        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              backgroundColor: '#0e1726',
              color: '#ffffff',
              borderRadius: 24,
              padding: '20px 28px',
              textAlign: 'center',
              fontSize: 29,
              fontWeight: 900,
            }}
          >
            ECONOMIA DE <span style={{ color: '#4ade80' }}>R$ 351</span> A CADA 1.000 KM!
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: 24, padding: '16px 24px' }}>
            <FooterMark cta="COMENTE: QUAL VOCÊ LEVA?" />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * V10 — APP UI CARD (Cara Nativa do Site comparadois.com.br)
   * ========================================================================= */
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0b4a94',
        fontFamily,
        padding: '38px 38px 34px 38px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Native Browser/App Window Frame */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#f3f5f9',
          borderRadius: 36,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 28px 70px rgba(0,0,0,0.42)',
        }}
      >
        {/* Top App Bar */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderBottom: '2px solid #d9e4f5',
            padding: '20px 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <Img src={staticFile(DATA.logo)} style={{ width: 38, height: 38, borderRadius: 9 }} />
            <span style={{ fontSize: 24, fontWeight: 900, color: '#0e1726' }}>comparadois.com.br</span>
          </div>
          <div
            style={{
              backgroundColor: '#edf3fc',
              color: LIGHT.primary,
              padding: '8px 18px',
              borderRadius: RADIUS.pill,
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            🔒 Comparativo Oficial
          </div>
        </div>

        {/* Title Banner */}
        <div style={{ backgroundColor: '#ffffff', padding: '24px 32px 22px 32px', borderBottom: '2px solid #e2e8f0' }}>
          <div style={{ fontSize: 38, fontWeight: 900, color: '#0e1726', letterSpacing: '-0.02em', textAlign: 'center' }}>
            Elétrico vs Combustão: Custo por 1.000 km
          </div>
        </div>

        {/* Product Photo Cards */}
        <div style={{ padding: '24px 28px 16px 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 24,
              border: '3px solid #1d9b4a',
              overflow: 'hidden',
            }}
          >
            <div style={{ height: 220 }}>
              <Img src={staticFile(DATA.dolphinImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '16px 18px', textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0e1726' }}>BYD Dolphin Mini</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: '#1d9b4a', marginTop: 2 }}>R$ 138</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#166534' }}>ELÉTRICO · -72% PARA RODAR</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 24,
              border: '2px solid #d9e4f5',
              overflow: 'hidden',
            }}
          >
            <div style={{ height: 220 }}>
              <Img src={staticFile(DATA.teraImg)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '16px 18px', textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0e1726' }}>VW Tera 200 TSI</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: '#0e1726', marginTop: 2 }}>R$ 489</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#64748b' }}>COMBUSTÃO · 1.0 TURBO</div>
            </div>
          </div>
        </div>

        {/* Native Comparadois Spec Table */}
        <div style={{ padding: '8px 28px 20px 28px', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { label: 'Custo para rodar 1.000 km', l: '✓ R$ 138', r: 'R$ 489', win: 'l' },
            { label: 'Consumo na cidade', l: '✓ 65,5 km/l eq.', r: '12,2 km/l', win: 'l' },
            { label: 'Potência · 0 a 100 km/h', l: '75 cv · 14,9 s', r: '✓ 128 cv · 9,8 s', win: 'r' },
            { label: 'Porta-malas · Lugares', l: '230 L · 4 lug.', r: '✓ 350 L · 5 lug.', win: 'r' },
          ].map((row, idx) => (
            <div key={idx}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#64748b', marginBottom: 4 }}>{row.label}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div
                  style={{
                    backgroundColor: row.win === 'l' ? '#eaf8ef' : '#ffffff',
                    border: `2px solid ${row.win === 'l' ? '#1d9b4a' : '#d9e4f5'}`,
                    color: row.win === 'l' ? '#0f5a2a' : '#0e1726',
                    borderRadius: 14,
                    padding: '11px 14px',
                    textAlign: 'center',
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  {row.l}
                </div>
                <div
                  style={{
                    backgroundColor: row.win === 'r' ? '#eaf8ef' : '#ffffff',
                    border: `2px solid ${row.win === 'r' ? '#1d9b4a' : '#d9e4f5'}`,
                    color: row.win === 'r' ? '#0f5a2a' : '#0e1726',
                    borderRadius: 14,
                    padding: '11px 14px',
                    textAlign: 'center',
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  {row.r}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Native Verdict Bar */}
        <div
          style={{
            backgroundColor: '#0e1726',
            color: '#ffffff',
            padding: '20px 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#4ade80' }}>VEREDITO COMPARADOIS</div>
            <div style={{ fontSize: 24, fontWeight: 900 }}>Elétrico economiza R$ 351 a cada 1.000 km!</div>
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#93c5fd' }}>👇 Comente!</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
