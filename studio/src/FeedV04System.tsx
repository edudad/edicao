import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

const LOGO = 'brand/logo_comparadois.png';

const V04 = {
  bg: '#090f1a',
  card: '#111b2e',
  card2: '#16233a',
  border: 'rgba(255,255,255,0.14)',
  blue: '#0071e3',
  blueLight: '#4da3ff',
  blueSoft: '#93c5fd',
  green: '#1d9b4a',
  greenBright: '#4ade80',
  orange: '#ff7a1a',
  red: '#ef4444',
  redBright: '#f87171',
  text: '#ffffff',
  muted: '#94a3b8',
};

export interface V04VsProps {
  variant: 'vs-showroom';
  eyebrow: string;
  title: string;
  cornerBadgeTop: string;
  cornerBadgeValue: string;
  centerDividerLabel: string;
  topItem: {
    pill: string;
    name: string;
    price: string;
    specs: string;
    imageFile: string;
    photoMode?: 'cover' | 'studio';
    accent: 'green' | 'orange' | 'blue';
  };
  bottomItem: {
    pill: string;
    name: string;
    price: string;
    specs: string;
    imageFile: string;
    photoMode?: 'cover' | 'studio';
    accent: 'green' | 'orange' | 'blue';
  };
  footerCta: string;
}

export interface V04AlertCompareProps {
  variant: 'alert-compare';
  eyebrow: string;
  headline: string;
  alertPill: string;
  left: {
    pill: string;
    name: string;
    price: string;
    imageFile: string;
    photoMode?: 'cover' | 'studio';
    bullets: [string, string];
  };
  right: {
    pill: string;
    name: string;
    price: string;
    imageFile: string;
    photoMode?: 'cover' | 'studio';
    highlightPill: string;
    subNote: string;
  };
  questionBanner: string;
  footerCta: string;
}

export interface V04AlertSingleProps {
  variant: 'alert-single';
  eyebrow: string;
  headline: string;
  alertPill: string;
  productName: string;
  price: string;
  priceSub: string;
  imageFile: string;
  photoMode?: 'cover' | 'studio';
  callouts: Array<{ label: string; tone: 'blue' | 'green' | 'orange' }>;
  questionBanner: string;
  footerCta: string;
}

export interface V04ProsConsProps {
  variant: 'pros-cons';
  eyebrow: string;
  eyebrowPill: string;
  productName: string;
  price: string;
  priceLabel: string;
  imageFile: string;
  photoMode?: 'cover' | 'studio';
  pros: string[];
  cons: string[];
  verdictTitle: string;
  verdictSub: string;
  footerCta: string;
}

export type FeedV04Props =
  | V04VsProps
  | V04AlertCompareProps
  | V04AlertSingleProps
  | V04ProsConsProps;

const V04Footer: React.FC<{ cta: string }> = ({ cta }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
    <div
      style={{
        fontSize: 20,
        fontWeight: 800,
        letterSpacing: '0.02em',
        color: '#e2e8f0',
      }}
    >
      👇 {cta}
    </div>
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <Img src={staticFile(LOGO)} style={{ width: 30, height: 30, borderRadius: 7 }} />
      <span
        style={{
          fontSize: 21,
          fontWeight: 800,
          color: V04.blueSoft,
          letterSpacing: '-0.02em',
        }}
      >
        comparadois.com.br
      </span>
    </div>
  </div>
);

const accentColors = (accent: 'green' | 'orange' | 'blue') => {
  if (accent === 'green') {
    return { border: V04.green, pillBg: V04.green, priceColor: V04.greenBright };
  }
  if (accent === 'orange') {
    return { border: 'rgba(255,122,26,0.82)', pillBg: V04.orange, priceColor: V04.orange };
  }
  return { border: V04.blue, pillBg: V04.blue, priceColor: V04.blueLight };
};

const ShowroomBanner: React.FC<V04VsProps['topItem']> = (item) => {
  const colors = accentColors(item.accent);
  const isCover = item.photoMode === 'cover';

  if (isCover) {
    return (
      <div
        style={{
          flex: 1,
          borderRadius: 30,
          overflow: 'hidden',
          position: 'relative',
          border: `3px solid ${colors.border}`,
          backgroundColor: V04.card,
        }}
      >
        <Img src={staticFile(item.imageFile)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(9,15,26,0.93) 0%, rgba(9,15,26,0.62) 48%, rgba(9,15,26,0.12) 100%)',
            padding: '30px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: colors.pillBg,
              color: '#ffffff',
              padding: '7px 18px',
              borderRadius: RADIUS.pill,
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            {item.pill}
          </div>
          <div>
            <div style={{ fontSize: 36, fontWeight: 900, color: '#ffffff', lineHeight: 1.05 }}>{item.name}</div>
            <div
              style={{
                fontSize: 74,
                fontWeight: 900,
                color: colors.priceColor,
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                marginTop: 4,
              }}
            >
              {item.price}
            </div>
            <div style={{ fontSize: 21, fontWeight: 700, color: '#e2e8f0', marginTop: 8 }}>{item.specs}</div>
          </div>
        </div>
      </div>
    );
  }

  // Studio cutout/white-background product render inside dark showroom banner
  return (
    <div
      style={{
        flex: 1,
        borderRadius: 30,
        overflow: 'hidden',
        position: 'relative',
        border: `3px solid ${colors.border}`,
        background: 'linear-gradient(125deg, #111b2e 0%, #162540 58%, #0d1626 100%)',
        padding: '28px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
      }}
    >
      <div style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: colors.pillBg,
            color: '#ffffff',
            padding: '7px 18px',
            borderRadius: RADIUS.pill,
            fontSize: 18,
            fontWeight: 900,
          }}
        >
          {item.pill}
        </div>
        <div>
          <div style={{ fontSize: 36, fontWeight: 900, color: '#ffffff', lineHeight: 1.05 }}>{item.name}</div>
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: colors.priceColor,
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              marginTop: 6,
            }}
          >
            {item.price}
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, color: '#cbd5e1', marginTop: 10, lineHeight: 1.3 }}>
            {item.specs}
          </div>
        </div>
      </div>

      {/* Crisp Studio Stage for Product Cutout */}
      <div
        style={{
          width: 310,
          height: 310,
          borderRadius: 26,
          backgroundColor: '#ffffff',
          padding: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 20px 44px rgba(0,0,0,0.42)',
        }}
      >
        <Img src={staticFile(item.imageFile)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
    </div>
  );
};

export const FeedV04System: React.FC<FeedV04Props> = (props) => {
  /* =========================================================================
   * STYLE 1: V04 VS SHOWROOM (Stacked Wide Showroom Banners + Logo Divider)
   * ========================================================================= */
  if (props.variant === 'vs-showroom') {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: V04.bg,
          fontFamily,
          padding: '38px 40px 32px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        {/* V04 Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: V04.blueLight, letterSpacing: '0.08em' }}>
              {props.eyebrow}
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              {props.title}
            </div>
          </div>
          <div
            style={{
              backgroundColor: V04.green,
              color: '#ffffff',
              padding: '12px 22px',
              borderRadius: 18,
              textAlign: 'right',
              flexShrink: 0,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800, color: '#dcfce7', letterSpacing: '0.04em' }}>
              {props.cornerBadgeTop}
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, lineHeight: 1.05 }}>{props.cornerBadgeValue}</div>
          </div>
        </div>

        <ShowroomBanner {...props.topItem} />

        {/* V04 Center Official Logo Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,0.16)' }} />
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: V04.card2,
              border: `2px solid ${V04.blue}`,
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
            }}
          >
            <Img src={staticFile(LOGO)} style={{ width: 34, height: 34, borderRadius: 8 }} />
            <span style={{ fontSize: 20, fontWeight: 900, color: '#ffffff', letterSpacing: '0.04em' }}>
              {props.centerDividerLabel}
            </span>
          </div>
          <div style={{ flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,0.16)' }} />
        </div>

        <ShowroomBanner {...props.bottomItem} />

        <V04Footer cta={props.footerCta} />
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * STYLE 2A: V04 ALERTA SHOWROOM — COMPARATIVO
   * ========================================================================= */
  if (props.variant === 'alert-compare') {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: V04.bg,
          fontFamily,
          padding: '38px 40px 32px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        {/* V04 Alert Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
          <div style={{ fontSize: 19, fontWeight: 800, color: V04.blueLight, letterSpacing: '0.08em' }}>
            {props.eyebrow}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: '#ffffff', lineHeight: 0.98, letterSpacing: '-0.03em' }}>
            {props.headline} ⚠️
          </div>
          <div
            style={{
              backgroundColor: V04.orange,
              color: '#ffffff',
              padding: '10px 30px',
              borderRadius: RADIUS.pill,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: '-0.01em',
            }}
          >
            {props.alertPill}
          </div>
        </div>

        {/* Two Sleek V04 Dark Showroom Comparison Cards */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {/* Left Card (Contender / Higher Price) */}
          <div
            style={{
              background: 'linear-gradient(160deg, #111b2e 0%, #16233a 100%)',
              border: '2.5px solid rgba(255,122,26,0.72)',
              borderRadius: 30,
              padding: '24px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  backgroundColor: V04.orange,
                  color: '#ffffff',
                  padding: '6px 16px',
                  borderRadius: RADIUS.pill,
                  fontSize: 16,
                  fontWeight: 900,
                }}
              >
                {props.left.pill}
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, color: '#ffffff', textAlign: 'center' }}>
                {props.left.name}
              </div>
              <div style={{ fontSize: 48, fontWeight: 900, color: V04.orange, lineHeight: 1 }}>
                {props.left.price}
              </div>
            </div>

            <div
              style={{
                height: 290,
                borderRadius: 24,
                backgroundColor: '#ffffff',
                padding: props.left.photoMode === 'cover' ? 0 : 18,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Img
                src={staticFile(props.left.imageFile)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: props.left.photoMode === 'cover' ? 'cover' : 'contain',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {props.left.bullets.map((b, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    border: '1.5px solid rgba(255,255,255,0.15)',
                    borderRadius: 14,
                    padding: '11px 14px',
                    textAlign: 'center',
                    fontSize: 19,
                    fontWeight: 800,
                    color: '#e2e8f0',
                  }}
                >
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* Right Card (Winner / Smart Buy) */}
          <div
            style={{
              background: 'linear-gradient(160deg, #0d2219 0%, #111b2e 100%)',
              border: `3px solid ${V04.green}`,
              borderRadius: 30,
              padding: '24px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  backgroundColor: V04.green,
                  color: '#ffffff',
                  padding: '6px 16px',
                  borderRadius: RADIUS.pill,
                  fontSize: 16,
                  fontWeight: 900,
                }}
              >
                {props.right.pill}
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, color: '#ffffff', textAlign: 'center' }}>
                {props.right.name}
              </div>
              <div style={{ fontSize: 48, fontWeight: 900, color: V04.greenBright, lineHeight: 1 }}>
                {props.right.price}
              </div>
            </div>

            <div
              style={{
                height: 290,
                borderRadius: 24,
                backgroundColor: '#ffffff',
                padding: props.right.photoMode === 'cover' ? 0 : 18,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Img
                src={staticFile(props.right.imageFile)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: props.right.photoMode === 'cover' ? 'cover' : 'contain',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  backgroundColor: V04.green,
                  borderRadius: 14,
                  padding: '11px 14px',
                  textAlign: 'center',
                  fontSize: 20,
                  fontWeight: 900,
                  color: '#ffffff',
                }}
              >
                {props.right.highlightPill}
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(74,222,128,0.12)',
                  border: '1.5px solid rgba(74,222,128,0.35)',
                  borderRadius: 14,
                  padding: '11px 14px',
                  textAlign: 'center',
                  fontSize: 19,
                  fontWeight: 800,
                  color: '#dcfce7',
                }}
              >
                {props.right.subNote}
              </div>
            </div>
          </div>
        </div>

        {/* Question Strip */}
        <div
          style={{
            backgroundColor: V04.blue,
            borderRadius: 20,
            padding: '16px 26px',
            textAlign: 'center',
            color: '#ffffff',
            fontSize: 26,
            fontWeight: 900,
          }}
        >
          {props.questionBanner}
        </div>

        <V04Footer cta={props.footerCta} />
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * STYLE 2B: V04 ALERTA SHOWROOM — PRODUTO ÚNICO / TUTORIAL
   * ========================================================================= */
  if (props.variant === 'alert-single') {
    const toneMap = {
      blue: { bg: 'rgba(0,113,227,0.18)', border: '#4da3ff', text: '#ffffff' },
      green: { bg: 'rgba(29,155,74,0.22)', border: '#4ade80', text: '#dcfce7' },
      orange: { bg: 'rgba(255,122,26,0.2)', border: '#ff7a1a', text: '#ffedd5' },
    };

    return (
      <AbsoluteFill
        style={{
          backgroundColor: V04.bg,
          fontFamily,
          padding: '38px 40px 32px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        {/* Top Alert Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
          <div style={{ fontSize: 19, fontWeight: 800, color: V04.blueLight, letterSpacing: '0.08em' }}>
            {props.eyebrow}
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, color: '#ffffff', lineHeight: 0.98, letterSpacing: '-0.03em' }}>
            {props.headline} ⚠️
          </div>
          <div
            style={{
              backgroundColor: V04.orange,
              color: '#ffffff',
              padding: '10px 30px',
              borderRadius: RADIUS.pill,
              fontSize: 28,
              fontWeight: 900,
            }}
          >
            {props.alertPill}
          </div>
        </div>

        {/* Hero Showroom Card */}
        <div
          style={{
            background: 'linear-gradient(135deg, #111b2e 0%, #162540 100%)',
            border: `3px solid ${V04.blue}`,
            borderRadius: 30,
            padding: '28px 30px',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <div
            style={{
              width: 340,
              height: 290,
              borderRadius: 24,
              backgroundColor: '#ffffff',
              padding: props.photoMode === 'cover' ? 0 : 18,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 18px 40px rgba(0,0,0,0.4)',
            }}
          >
            <Img
              src={staticFile(props.imageFile)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: props.photoMode === 'cover' ? 'cover' : 'contain',
              }}
            />
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: V04.blueSoft, letterSpacing: '0.05em' }}>
              {props.priceSub}
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: '#ffffff', lineHeight: 1.05 }}>
              {props.productName}
            </div>
            <div style={{ fontSize: 64, fontWeight: 900, color: V04.greenBright, lineHeight: 1.0 }}>
              {props.price}
            </div>
          </div>
        </div>

        {/* 2x2 Dark Glass Callouts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {props.callouts.map((c, idx) => {
            const t = toneMap[c.tone];
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: t.bg,
                  border: `2px solid ${t.border}`,
                  borderRadius: 20,
                  padding: '20px 22px',
                  fontSize: 22,
                  fontWeight: 800,
                  color: t.text,
                  lineHeight: 1.25,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {c.label}
              </div>
            );
          })}
        </div>

        {/* Question Strip */}
        <div
          style={{
            backgroundColor: V04.blue,
            borderRadius: 20,
            padding: '16px 26px',
            textAlign: 'center',
            color: '#ffffff',
            fontSize: 26,
            fontWeight: 900,
          }}
        >
          {props.questionBanner}
        </div>

        <V04Footer cta={props.footerCta} />
      </AbsoluteFill>
    );
  }

  /* =========================================================================
   * STYLE 3: V04 INFOGRÁFICO PRÓS E CONTRAS SHOWROOM (Dark Tech Editorial)
   * ========================================================================= */
  return (
    <AbsoluteFill
      style={{
        backgroundColor: V04.bg,
        fontFamily,
        padding: '38px 40px 32px 40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 18,
      }}
    >
      {/* Top Eyebrow + Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 19, fontWeight: 800, color: V04.blueLight, letterSpacing: '0.07em' }}>
              {props.eyebrow}
            </span>
            <span
              style={{
                backgroundColor: V04.card2,
                border: `1.5px solid ${V04.blue}`,
                color: V04.blueSoft,
                padding: '4px 14px',
                borderRadius: RADIUS.pill,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              {props.eyebrowPill}
            </span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em', lineHeight: 1.04 }}>
            {props.productName}
          </div>
        </div>

        <div
          style={{
            backgroundColor: V04.blue,
            color: '#ffffff',
            padding: '12px 22px',
            borderRadius: 18,
            textAlign: 'right',
            flexShrink: 0,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, color: '#dbeafe' }}>{props.priceLabel}</div>
          <div style={{ fontSize: 32, fontWeight: 900, lineHeight: 1.05 }}>{props.price}</div>
        </div>
      </div>

      {/* Hero Product Stage (V04 Showroom Banner) */}
      <div
        style={{
          height: 430,
          borderRadius: 30,
          background: 'linear-gradient(135deg, #111b2e 0%, #162540 100%)',
          border: `2px solid ${V04.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: 470,
            height: 374,
            borderRadius: 26,
            backgroundColor: '#ffffff',
            padding: props.photoMode === 'cover' ? 0 : 20,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
          }}
        >
          <Img
            src={staticFile(props.imageFile)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: props.photoMode === 'cover' ? 'cover' : 'contain',
            }}
          />
        </div>
      </div>

      {/* 2-Column Dark Showroom Pros & Cons */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* PRÓS */}
        <div
          style={{
            background: 'linear-gradient(160deg, #0d2219 0%, #111b2e 100%)',
            border: `2.5px solid ${V04.green}`,
            borderRadius: 28,
            padding: '28px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: V04.green,
              color: '#ffffff',
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            ✓ PRÓS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {props.pros.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  fontSize: 25,
                  fontWeight: 700,
                  color: '#f1f5f9',
                  lineHeight: 1.25,
                }}
              >
                <span style={{ color: V04.greenBright, fontWeight: 900, fontSize: 26, lineHeight: 1.1 }}>✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CONTRAS */}
        <div
          style={{
            background: 'linear-gradient(160deg, #271319 0%, #111b2e 100%)',
            border: '2.5px solid rgba(239,68,68,0.78)',
            borderRadius: 28,
            padding: '28px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: V04.red,
              color: '#ffffff',
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            ✕ CONTRAS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {props.cons.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  fontSize: 25,
                  fontWeight: 700,
                  color: '#f1f5f9',
                  lineHeight: 1.25,
                }}
              >
                <span style={{ color: V04.redBright, fontWeight: 900, fontSize: 25, lineHeight: 1.1 }}>✕</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* V04 Verdict Strip */}
      <div
        style={{
          backgroundColor: V04.card2,
          border: `2.5px solid ${V04.blue}`,
          borderRadius: 22,
          padding: '18px 26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontSize: 25, fontWeight: 900, color: '#ffffff' }}>{props.verdictTitle}</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: V04.blueSoft, marginTop: 2 }}>{props.verdictSub}</div>
        </div>
        <Img src={staticFile(LOGO)} style={{ width: 46, height: 46, borderRadius: 11, flexShrink: 0 }} />
      </div>

      <V04Footer cta={props.footerCta} />
    </AbsoluteFill>
  );
};
