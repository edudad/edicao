import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { LIGHT, RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

/**
 * STYLE 1: INFOGRÁFICO PRÓS E CONTRAS (Clean Solid Light Card — ideal for single product)
 */
export interface FeedProsConsProps {
  variant: 'pros-cons';
  eyebrow: string;
  eyebrowPill: string;
  productName: string;
  imageFile: string;
  pros: string[];
  cons: string[];
  verdictTitle: string;
  verdictSub: string;
  highlightBadgeTop: string;
  highlightBadgeValue: string;
  footerCta?: string;
}

/**
 * STYLE 2: VS TELA DIVIDIDA (Left Light / Right Solid Comparadois Blue + Official Logo as VS in Center)
 */
export interface FeedVsSplitProps {
  variant: 'vs-split';
  headerTitle: string;
  headerPill: string;
  left: {
    name: string;
    imageFile: string;
    specs: [string, string, string];
    price: string;
  };
  right: {
    name: string;
    imageFile: string;
    specs: [string, string, string];
    price: string;
  };
  footerQuestion: string;
}

/**
 * STYLE 3: ALERTA (High-Contrast Solid Dark Navy + Yellow/Orange Alert Pill + Price Tags & Callouts)
 */
export interface FeedAlertProps {
  variant: 'alert';
  headlineTop: string;
  headlineBottom: string;
  alertBanner: string;
  left: {
    name: string;
    imageFile: string;
    price: string;
    sub: string;
    callouts: [string, string];
  };
  right: {
    name: string;
    imageFile: string;
    price: string;
    sub: string;
  };
  questionBanner: string;
  footerCta?: string;
}

/**
 * STYLE 3B: ALERTA PRODUTO ÚNICO (Solid Dark Navy + Single Hero Product + Callouts)
 */
export interface FeedAlertSingleProps {
  variant: 'alert-single';
  headlineTop: string;
  headlineBottom: string;
  alertBanner: string;
  productName: string;
  imageFile: string;
  price: string;
  priceSub: string;
  callouts: Array<{ label: string; highlight?: 'blue' | 'green' | 'orange' }>;
  questionBanner: string;
  footerCta?: string;
}

export type FeedPostTemplateProps =
  | FeedProsConsProps
  | FeedVsSplitProps
  | FeedAlertProps
  | FeedAlertSingleProps;

const BrandFooter: React.FC<{ dark?: boolean; ctaText: string; icon?: string }> = ({
  dark = false,
  ctaText,
  icon = '🔖',
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10,
      width: '100%',
    }}
  >
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 22,
        fontWeight: 800,
        letterSpacing: '0.02em',
        color: dark ? '#ffffff' : '#0e1726',
      }}
    >
      <span>{icon}</span>
      <span>{ctaText}</span>
    </div>
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <Img
        src={staticFile('brand/logo_comparadois.png')}
        style={{ width: 32, height: 32, borderRadius: 8 }}
      />
      <span
        style={{
          fontSize: 22,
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

export const FeedPostTemplates: React.FC<FeedPostTemplateProps> = (props) => {
  /* =========================================================================
   * VARIANT 1: INFOGRÁFICO PRÓS E CONTRAS
   * ========================================================================= */
  if (props.variant === 'pros-cons') {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#e8eef7',
          fontFamily,
          padding: '34px 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#ffffff',
            borderRadius: 40,
            border: '2px solid #d9e4f5',
            boxShadow: '0 24px 60px rgba(11, 74, 148, 0.12)',
            padding: '40px 42px 34px 42px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Header: Eyebrow + Product Title */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              <span
                style={{
                  fontSize: 25,
                  fontWeight: 700,
                  color: '#334155',
                  letterSpacing: '0.03em',
                }}
              >
                {props.eyebrow}
              </span>
              <span
                style={{
                  border: '2px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  color: '#334155',
                  padding: '6px 18px',
                  borderRadius: RADIUS.pill,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: '0.03em',
                }}
              >
                {props.eyebrowPill}
              </span>
            </div>

            <div
              style={{
                fontSize: 54,
                fontWeight: 900,
                color: '#0e1726',
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                textAlign: 'center',
              }}
            >
              {props.productName}
            </div>
          </div>

          {/* Center Hero Product Stage (Seamless Floating on White Card) */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 360,
              position: 'relative',
            }}
          >
            <Img
              src={staticFile(props.imageFile)}
              style={{
                width: 350,
                height: 350,
                objectFit: 'contain',
              }}
            />
          </div>

          {/* Pros & Cons 2-Column Infographic */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2px 1fr',
              gap: 24,
              alignItems: 'start',
            }}
          >
            {/* PRÓS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ flex: 1, height: 3, backgroundColor: LIGHT.win, borderRadius: 2 }} />
                <div
                  style={{
                    backgroundColor: LIGHT.win,
                    color: '#ffffff',
                    padding: '8px 24px',
                    borderRadius: RADIUS.pill,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  ✓ PRÓS
                </div>
                <div style={{ flex: 1, height: 3, backgroundColor: LIGHT.win, borderRadius: 2 }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 4 }}>
                {props.pros.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      fontSize: 23,
                      fontWeight: 700,
                      color: '#1e293b',
                      lineHeight: 1.25,
                    }}
                  >
                    <span style={{ color: LIGHT.win, fontWeight: 900, fontSize: 25, lineHeight: 1.1 }}>
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical Divider */}
            <div style={{ width: 2, height: '100%', backgroundColor: '#e2e8f0' }} />

            {/* CONTRAS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ flex: 1, height: 3, backgroundColor: '#dc2626', borderRadius: 2 }} />
                <div
                  style={{
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    padding: '8px 24px',
                    borderRadius: RADIUS.pill,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  ✕ CONTRAS
                </div>
                <div style={{ flex: 1, height: 3, backgroundColor: '#dc2626', borderRadius: 2 }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 4 }}>
                {props.cons.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      fontSize: 23,
                      fontWeight: 700,
                      color: '#1e293b',
                      lineHeight: 1.25,
                    }}
                  >
                    <span style={{ color: '#dc2626', fontWeight: 900, fontSize: 24, lineHeight: 1.1 }}>
                      ✕
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Verdict Box */}
          <div
            style={{
              backgroundColor: '#edf3fc',
              border: `2.5px solid ${LIGHT.primary}`,
              borderRadius: 24,
              padding: '20px 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#0e1726', lineHeight: 1.15 }}>
                {props.verdictTitle}
              </div>
              <div style={{ fontSize: 21, fontWeight: 600, color: '#475569', marginTop: 4 }}>
                {props.verdictSub}
              </div>
            </div>
            <div
              style={{
                backgroundColor: LIGHT.primary,
                color: '#ffffff',
                borderRadius: 18,
                padding: '12px 22px',
                textAlign: 'center',
                flexShrink: 0,
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 700, color: '#dbeafe', letterSpacing: '0.04em' }}>
                {props.highlightBadgeTop}
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.1 }}>
                {props.highlightBadgeValue}
              </div>
            </div>
          </div>

          {/* Clean Footer with Official Logo */}
          <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: 18 }}>
            <BrandFooter ctaText={props.footerCta || 'SALVE ESTE POST PARA NÃO ESQUECER'} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * VARIANT 2: VS TELA DIVIDIDA (Official Logo in Center as "VS")
   * ========================================================================= */
  if (props.variant === 'vs-split') {
    return (
      <AbsoluteFill style={{ fontFamily, overflow: 'hidden', backgroundColor: '#ffffff' }}>
        {/* Split Solid Background: Left #f3f6fb | Right #0b4a94 */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
          <div style={{ flex: 1, backgroundColor: '#f3f6fb' }} />
          <div style={{ flex: 1, backgroundColor: LIGHT.heroBg }} />
        </div>

        {/* Center Solid Divider Line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 4,
            transform: 'translateX(-50%)',
            backgroundColor: '#0071e3',
            opacity: 0.35,
          }}
        />

        {/* Top Header Card */}
        <div
          style={{
            position: 'relative',
            zIndex: 20,
            padding: '44px 70px 0 70px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: '#0e1726',
              border: `3px solid ${LIGHT.primary}`,
              borderRadius: 30,
              padding: '28px 46px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 20px 44px rgba(0,0,0,0.28)',
            }}
          >
            <div
              style={{
                fontSize: 54,
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
              }}
            >
              {props.headerTitle}
            </div>
          </div>
          <div
            style={{
              marginTop: -20,
              backgroundColor: '#ffffff',
              border: `2.5px solid ${LIGHT.primary}`,
              color: '#0e1726',
              padding: '8px 26px',
              borderRadius: RADIUS.pill,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.04em',
              boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
            }}
          >
            {props.headerPill}
          </div>
        </div>

        {/* Main Two-Column Products Area */}
        <div
          style={{
            position: 'relative',
            zIndex: 15,
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            padding: '34px 36px 24px 36px',
            gap: 44,
            alignItems: 'center',
          }}
        >
          {/* LEFT PRODUCT (Light Side) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: '#0e1726',
                textAlign: 'center',
                letterSpacing: '-0.02em',
              }}
            >
              {props.left.name}
            </div>
            <div
              style={{
                width: 320,
                height: 360,
                backgroundColor: '#ffffff',
                borderRadius: 32,
                border: '2px solid #d9e4f5',
                padding: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 16px 36px rgba(11, 74, 148, 0.1)',
              }}
            >
              <Img
                src={staticFile(props.left.imageFile)}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
              {props.left.specs.map((sp, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #d9e4f5',
                    borderRadius: 16,
                    padding: '12px 18px',
                    textAlign: 'center',
                    fontSize: 23,
                    fontWeight: 800,
                    color: '#0e1726',
                  }}
                >
                  {sp}
                </div>
              ))}
              <div
                style={{
                  backgroundColor: LIGHT.primary,
                  borderRadius: 16,
                  padding: '14px 18px',
                  textAlign: 'center',
                  fontSize: 30,
                  fontWeight: 900,
                  color: '#ffffff',
                }}
              >
                {props.left.price}
              </div>
            </div>
          </div>

          {/* RIGHT PRODUCT (Solid Brand Blue Side) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: '#ffffff',
                textAlign: 'center',
                letterSpacing: '-0.02em',
              }}
            >
              {props.right.name}
            </div>
            <div
              style={{
                width: 320,
                height: 360,
                backgroundColor: '#ffffff',
                borderRadius: 32,
                padding: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 18px 40px rgba(0,0,0,0.28)',
              }}
            >
              <Img
                src={staticFile(props.right.imageFile)}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
              {props.right.specs.map((sp, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.14)',
                    border: '2px solid rgba(255,255,255,0.28)',
                    borderRadius: 16,
                    padding: '12px 18px',
                    textAlign: 'center',
                    fontSize: 23,
                    fontWeight: 800,
                    color: '#ffffff',
                  }}
                >
                  {sp}
                </div>
              ))}
              <div
                style={{
                  backgroundColor: '#1d9b4a',
                  borderRadius: 16,
                  padding: '14px 18px',
                  textAlign: 'center',
                  fontSize: 30,
                  fontWeight: 900,
                  color: '#ffffff',
                }}
              >
                {props.right.price}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER OFFICIAL COMPARADOIS LOGO PLAYING THE ROLE OF "VS" */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 575,
            transform: 'translate(-50%, -50%)',
            zIndex: 35,
            width: 144,
            height: 144,
            borderRadius: 999,
            backgroundColor: '#0e1726',
            border: '6px solid #0071e3',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.38)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Img
            src={staticFile('brand/logo_comparadois.png')}
            style={{ width: 124, height: 124, objectFit: 'contain' }}
          />
        </div>

        {/* Unified Brand Footer Card */}
        <div
          style={{
            position: 'relative',
            zIndex: 25,
            padding: '0 44px 32px 44px',
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '2px solid #d9e4f5',
              borderRadius: 24,
              padding: '18px 28px',
              boxShadow: '0 14px 34px rgba(0, 0, 0, 0.2)',
            }}
          >
            <BrandFooter
              icon="👇"
              ctaText={props.footerQuestion.replace(/\s*👇\s*$/, '')}
            />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * VARIANT 3B: ESTILO ALERTA — PRODUTO ÚNICO
   * ========================================================================= */
  if (props.variant === 'alert-single') {
    const colorMap = {
      blue: { bg: '#0b4a94', border: '#4da3ff', text: '#ffffff' },
      green: { bg: '#14532d', border: '#4ade80', text: '#ffffff' },
      orange: { bg: '#7c2d12', border: '#ff7a1a', text: '#ffffff' },
    };

    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#0e1726',
          fontFamily,
          padding: '44px 44px 36px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        {/* Top Alert Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              textAlign: 'center',
            }}
          >
            {props.headlineTop}
            <br />
            {props.headlineBottom} ⚠️
          </div>

          <div
            style={{
              backgroundColor: '#ff7a1a',
              color: '#ffffff',
              padding: '12px 34px',
              borderRadius: 16,
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: '-0.01em',
            }}
          >
            {props.alertBanner}
          </div>
        </div>

        {/* Center Single Hero Product + Side Callouts */}
        <div
          style={{
            backgroundColor: '#16233a',
            border: `2.5px solid ${LIGHT.primary}`,
            borderRadius: 36,
            padding: '32px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
              {props.productName}
            </div>
            <div
              style={{
                backgroundColor: '#ffffff',
                color: '#0e1726',
                padding: '10px 24px',
                borderRadius: RADIUS.pill,
                fontSize: 32,
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              {props.price}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            {/* Product Image */}
            <div
              style={{
                width: 320,
                height: 360,
                backgroundColor: '#ffffff',
                borderRadius: 28,
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile(props.imageFile)}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>

            {/* Right Callout Stack */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#93c5fd', letterSpacing: '0.05em' }}>
                {props.priceSub}
              </div>
              {props.callouts.map((c, idx) => {
                const palette = colorMap[c.highlight || 'blue'];
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: palette.bg,
                      border: `2px solid ${palette.border}`,
                      borderRadius: 18,
                      padding: '16px 20px',
                      color: palette.text,
                      fontSize: 23,
                      fontWeight: 800,
                      lineHeight: 1.2,
                    }}
                  >
                    {c.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Question Banner */}
        <div
          style={{
            backgroundColor: '#0071e3',
            borderRadius: 20,
            padding: '18px 28px',
            textAlign: 'center',
            color: '#ffffff',
            fontSize: 28,
            fontWeight: 900,
          }}
        >
          {props.questionBanner}
        </div>

        {/* Footer */}
        <div
          style={{
            backgroundColor: '#16233a',
            border: '2px solid rgba(255,255,255,0.16)',
            borderRadius: 22,
            padding: '18px 24px',
          }}
        >
          <BrandFooter
            dark
            icon="👇"
            ctaText={props.footerCta || 'LEIA A LEGENDA ANTES DE DECIDIR'}
          />
        </div>
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * VARIANT 3: ESTILO ALERTA (Solid Dark Navy #0e1726 + Brand Blue/Orange Alert)
   * ========================================================================= */
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0e1726',
        fontFamily,
        padding: '44px 44px 36px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Top Alert Headline */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 0.98,
            letterSpacing: '-0.03em',
            textAlign: 'center',
          }}
        >
          {props.headlineTop}
          <br />
          {props.headlineBottom} ⚠️
        </div>

        <div
          style={{
            backgroundColor: '#ff7a1a',
            color: '#ffffff',
            padding: '12px 34px',
            borderRadius: 16,
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: '-0.01em',
          }}
        >
          {props.alertBanner}
        </div>
      </div>

      {/* Center Products + Floating Tags */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Left Product */}
        <div
          style={{
            backgroundColor: '#16233a',
            border: `2.5px solid ${LIGHT.primary}`,
            borderRadius: 32,
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: '#ffffff' }}>{props.left.name}</div>
          <div
            style={{
              backgroundColor: '#ffffff',
              color: '#0e1726',
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            {props.left.price}
          </div>
          <div
            style={{
              width: 260,
              height: 280,
              backgroundColor: '#ffffff',
              borderRadius: 24,
              padding: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Img
              src={staticFile(props.left.imageFile)}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
            {props.left.callouts.map((c, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#0b4a94',
                  border: '2px solid #4da3ff',
                  borderRadius: 14,
                  padding: '10px 14px',
                  textAlign: 'center',
                  color: '#ffffff',
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>

        {/* Right Product */}
        <div
          style={{
            backgroundColor: '#16233a',
            border: `2.5px solid ${LIGHT.win}`,
            borderRadius: 32,
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: '#ffffff' }}>{props.right.name}</div>
          <div
            style={{
              backgroundColor: LIGHT.win,
              color: '#ffffff',
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            {props.right.price}
          </div>
          <div
            style={{
              width: 260,
              height: 280,
              backgroundColor: '#ffffff',
              borderRadius: 24,
              padding: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Img
              src={staticFile(props.right.imageFile)}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
          <div
            style={{
              backgroundColor: '#1d9b4a',
              borderRadius: 16,
              padding: '14px 18px',
              width: '100%',
              textAlign: 'center',
              color: '#ffffff',
              fontSize: 22,
              fontWeight: 900,
            }}
          >
            {props.right.sub}
          </div>
        </div>
      </div>

      {/* Question Banner */}
      <div
        style={{
          backgroundColor: '#0071e3',
          borderRadius: 20,
          padding: '16px 28px',
          textAlign: 'center',
          color: '#ffffff',
          fontSize: 28,
          fontWeight: 900,
        }}
      >
        {props.questionBanner}
      </div>

      {/* Footer */}
      <div
        style={{
          backgroundColor: '#16233a',
          border: '2px solid rgba(255,255,255,0.16)',
          borderRadius: 22,
          padding: '18px 24px',
        }}
      >
        <BrandFooter
          dark
          icon="👇"
          ctaText={props.footerCta || 'LEIA A LEGENDA ANTES DE DECIDIR'}
        />
      </div>
    </AbsoluteFill>
  );
};
