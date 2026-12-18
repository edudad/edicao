import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { LIGHT, RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export interface InstagramSingleProps {
  mode: 'single';
  eyebrow: string;
  title: string;
  price: string;
  priceSub: string;
  imageFile: string;
  highlights: Array<{ label: string; value: string; accent?: boolean }>;
  footerNote: string;
}

export interface InstagramCompareProps {
  mode: 'compare';
  eyebrow: string;
  title: string;
  left: {
    name: string;
    price: string;
    score: string;
    imageFile: string;
    badge?: string;
    winner?: boolean;
  };
  right: {
    name: string;
    price: string;
    score: string;
    imageFile: string;
    badge?: string;
    winner?: boolean;
  };
  highlights: string[];
  footerNote: string;
}

export type InstagramPostCardProps = InstagramSingleProps | InstagramCompareProps;

export const InstagramPostCard: React.FC<InstagramPostCardProps> = (props) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT.heroBg,
        fontFamily,
        padding: '48px 46px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Brand Glow */}
      <div
        style={{
          position: 'absolute',
          inset: -140,
          background:
            'radial-gradient(circle at 80% 18%, rgba(0, 113, 227, 0.55) 0%, rgba(11, 74, 148, 0) 58%), radial-gradient(circle at 18% 85%, rgba(56, 189, 248, 0.25) 0%, rgba(11, 74, 148, 0) 52%)',
        }}
      />

      {/* TOP HEADER: Comparadois Brand + Eyebrow */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              backgroundColor: '#181b22',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 22,
              border: '2px solid rgba(255,255,255,0.2)',
            }}
          >
            vs
          </div>
          <span
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.03em',
            }}
          >
            Comparadois
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.16)',
            border: '1.5px solid rgba(255,255,255,0.3)',
            color: '#ffffff',
            padding: '10px 22px',
            borderRadius: RADIUS.pill,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.04em',
          }}
        >
          {props.eyebrow}
        </div>
      </div>

      {/* MAIN CARD */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          backgroundColor: '#ffffff',
          borderRadius: 38,
          padding: '40px 38px',
          boxShadow: '0 30px 75px rgba(0,0,0,0.35)',
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
        }}
      >
        {/* Headline */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: LIGHT.ink,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            textAlign: 'center',
          }}
        >
          {props.title}
        </div>

        {props.mode === 'single' ? (
          <>
            {/* Hero Product Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 30,
                backgroundColor: LIGHT.bg,
                borderRadius: 28,
                padding: '26px 28px',
                border: `2px solid ${LIGHT.line}`,
              }}
            >
              <div
                style={{
                  width: 260,
                  height: 310,
                  backgroundColor: '#ffffff',
                  borderRadius: 24,
                  padding: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 26px rgba(0,0,0,0.08)',
                  flexShrink: 0,
                }}
              >
                <Img
                  src={staticFile(props.imageFile)}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: LIGHT.muted }}>
                  {props.priceSub}
                </div>
                <div
                  style={{
                    fontSize: 56,
                    fontWeight: 800,
                    color: LIGHT.primary,
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                  }}
                >
                  {props.price}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignSelf: 'flex-start',
                    backgroundColor: '#fff3e8',
                    border: '2px solid #ff7a1a',
                    color: '#c2410c',
                    padding: '10px 18px',
                    borderRadius: 16,
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  {props.footerNote}
                </div>
              </div>
            </div>

            {/* 2x2 Spec Highlights Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {props.highlights.map((h, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: h.accent ? LIGHT.primarySoft : LIGHT.surface2,
                    border: `2px solid ${h.accent ? LIGHT.primary : LIGHT.line}`,
                    borderRadius: 22,
                    padding: '20px 22px',
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 700, color: LIGHT.muted, marginBottom: 6 }}>
                    {h.label}
                  </div>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 800,
                      color: h.accent ? LIGHT.primary : LIGHT.ink,
                      lineHeight: 1.12,
                    }}
                  >
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Side-by-Side Compare Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, position: 'relative' }}>
              {[props.left, props.right].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: item.winner ? LIGHT.primarySoft : LIGHT.bg,
                    border: `3px solid ${item.winner ? LIGHT.primary : LIGHT.line}`,
                    borderRadius: 28,
                    padding: '22px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: 10,
                  }}
                >
                  {item.badge && (
                    <div
                      style={{
                        backgroundColor: item.winner ? LIGHT.win : '#181b22',
                        color: '#ffffff',
                        padding: '6px 16px',
                        borderRadius: RADIUS.pill,
                        fontSize: 18,
                        fontWeight: 800,
                      }}
                    >
                      {item.badge}
                    </div>
                  )}
                  <div
                    style={{
                      width: 210,
                      height: 240,
                      backgroundColor: '#ffffff',
                      borderRadius: 22,
                      padding: 14,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Img
                      src={staticFile(item.imageFile)}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: LIGHT.ink }}>{item.name}</div>
                  <div style={{ fontSize: 36, fontWeight: 800, color: item.winner ? LIGHT.primary : LIGHT.ink }}>
                    {item.price}
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: item.winner ? LIGHT.winInk : LIGHT.muted,
                      backgroundColor: item.winner ? LIGHT.winSoft : LIGHT.surface2,
                      padding: '6px 16px',
                      borderRadius: RADIUS.pill,
                    }}
                  >
                    Nota: {item.score}
                  </div>
                </div>
              ))}
            </div>

            {/* Key Takeaways */}
            <div
              style={{
                backgroundColor: LIGHT.bg,
                borderRadius: 24,
                border: `2px solid ${LIGHT.line}`,
                padding: '20px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              {props.highlights.map((line, idx) => (
                <div key={idx} style={{ fontSize: 24, fontWeight: 700, color: LIGHT.ink2 }}>
                  ✓ {line}
                </div>
              ))}
            </div>

            <div
              style={{
                textAlign: 'center',
                fontSize: 24,
                fontWeight: 800,
                color: LIGHT.primary,
              }}
            >
              {props.footerNote}
            </div>
          </>
        )}
      </div>

      {/* BOTTOM CTA DOCK */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: LIGHT.dockBg,
          padding: '20px 30px',
          borderRadius: RADIUS.pill,
          boxShadow: '0 16px 36px rgba(0,0,0,0.35)',
        }}
      >
        <span style={{ color: LIGHT.dockInk, fontSize: 26, fontWeight: 700 }}>
          Compare lado a lado grátis:
        </span>
        <span
          style={{
            backgroundColor: LIGHT.dockCta,
            color: '#ffffff',
            padding: '10px 26px',
            borderRadius: RADIUS.pill,
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          comparadois.com.br
        </span>
      </div>
    </AbsoluteFill>
  );
};
