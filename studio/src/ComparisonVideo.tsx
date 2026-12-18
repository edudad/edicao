import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { ComparisonProps, LIGHT, RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

const BrandLogo: React.FC<{ dark?: boolean; scale?: number }> = ({ dark = false, scale = 1 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 * scale }}>
    <div
      style={{
        width: 40 * scale,
        height: 40 * scale,
        borderRadius: 10 * scale,
        backgroundColor: '#181b22',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        fontWeight: 800,
        fontSize: 16 * scale,
        letterSpacing: '-0.04em',
        border: '1px solid rgba(255,255,255,0.14)',
      }}
    >
      vs
    </div>
    <span
      style={{
        fontSize: 28 * scale,
        fontWeight: 700,
        letterSpacing: '-0.025em',
        color: dark ? '#ffffff' : LIGHT.ink,
      }}
    >
      Comparadois
    </span>
  </div>
);

const IntroScene: React.FC<ComparisonProps> = ({ eyebrow, productA, productB, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const titleAnim = spring({ frame, fps, config: { damping: 200, stiffness: 180 } });
  const subAnim = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 200, stiffness: 180 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT.heroBg,
        fontFamily,
        justifyContent: 'center',
        alignItems: 'center',
        padding: isVertical ? '80px 64px' : '80px 140px',
      }}
    >
      <div style={{ position: 'absolute', top: 48, left: 64 }}>
        <BrandLogo dark scale={isVertical ? 1.1 : 1} />
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '10px 22px',
          borderRadius: RADIUS.pill,
          backgroundColor: 'rgba(255,255,255,0.14)',
          color: '#dbeafe',
          fontSize: isVertical ? 24 : 20,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginBottom: 28,
          opacity: titleAnim,
          transform: `translateY(${interpolate(titleAnim, [0, 1], [24, 0])}px)`,
        }}
      >
        ⇄ {eyebrow}
      </div>

      <div
        style={{
          textAlign: 'center',
          color: LIGHT.heroTitle,
          fontSize: isVertical ? 76 : 84,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: '-0.035em',
          maxWidth: isVertical ? 940 : 1400,
          opacity: titleAnim,
          transform: `translateY(${interpolate(titleAnim, [0, 1], [36, 0])}px)`,
        }}
      >
        {productA}
        <span style={{ color: '#6cb3ff', margin: '0 22px', fontWeight: 600 }}>vs</span>
        {productB}
      </div>

      <div
        style={{
          marginTop: 28,
          textAlign: 'center',
          color: LIGHT.heroSub,
          fontSize: isVertical ? 34 : 30,
          fontWeight: 400,
          lineHeight: 1.4,
          maxWidth: isVertical ? 860 : 1080,
          opacity: subAnim,
          transform: `translateY(${interpolate(subAnim, [0, 1], [20, 0])}px)`,
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};

const SpecsScene: React.FC<ComparisonProps> = ({
  category,
  productA,
  productB,
  initialA,
  initialB,
  imageA,
  imageB,
  specs,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const headerAnim = spring({ frame, fps, config: { damping: 200, stiffness: 180 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT.sectionCompareBg,
        fontFamily,
        padding: isVertical ? '72px 48px' : '56px 96px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: isVertical ? 40 : 28,
          opacity: headerAnim,
        }}
      >
        <BrandLogo scale={isVertical ? 1.0 : 0.9} />
        <div
          style={{
            padding: '10px 24px',
            borderRadius: RADIUS.pill,
            backgroundColor: LIGHT.primarySoft,
            color: LIGHT.primary,
            fontSize: isVertical ? 24 : 20,
            fontWeight: 700,
            letterSpacing: '0.03em',
          }}
        >
          {category}
        </div>
      </div>

      {/* Main White Card */}
      <div
        style={{
          flex: 1,
          backgroundColor: LIGHT.surface,
          borderRadius: RADIUS.xl,
          border: `2px solid ${LIGHT.line}`,
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.06)',
          padding: isVertical ? '44px 36px' : '36px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Product Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: 24,
            paddingBottom: 24,
            borderBottom: `2px solid ${LIGHT.line}`,
            opacity: headerAnim,
          }}
        >
          {[
            { name: productA, initial: initialA || productA.slice(0, 1), img: imageA },
            { name: productB, initial: initialB || productB.slice(0, 1), img: imageB },
          ].map((item, idx) => (
            <React.Fragment key={item.name}>
              {idx === 1 && (
                <div
                  style={{
                    color: LIGHT.muted,
                    fontSize: isVertical ? 32 : 28,
                    fontWeight: 700,
                    padding: '8px 18px',
                    borderRadius: RADIUS.pill,
                    backgroundColor: LIGHT.surface2,
                  }}
                >
                  vs
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: isVertical ? 110 : 88,
                    height: isVertical ? 110 : 88,
                    borderRadius: RADIUS.lg,
                    backgroundColor: LIGHT.primarySoft,
                    color: LIGHT.primary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: isVertical ? 40 : 34,
                    fontWeight: 800,
                    overflow: 'hidden',
                  }}
                >
                  {item.img ? (
                    <Img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  ) : (
                    item.initial
                  )}
                </div>
                <div
                  style={{
                    fontSize: isVertical ? 30 : 28,
                    fontWeight: 700,
                    color: LIGHT.ink,
                    textAlign: 'center',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {item.name}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Spec Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: isVertical ? 24 : 18, marginTop: 24, flex: 1, justifyContent: 'center' }}>
          {specs.map((spec, index) => {
            const rowAnim = spring({
              frame: Math.max(0, frame - (10 + index * 14)),
              fps,
              config: { damping: 200, stiffness: 180 },
            });

            return (
              <div
                key={spec.label}
                style={{
                  opacity: rowAnim,
                  transform: `translateY(${interpolate(rowAnim, [0, 1], [24, 0])}px)`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    fontSize: isVertical ? 22 : 18,
                    fontWeight: 700,
                    color: LIGHT.muted,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    textAlign: 'center',
                  }}
                >
                  {spec.label}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 18,
                  }}
                >
                  {[
                    { value: spec.valueA, isWin: spec.winner === 'A' },
                    { value: spec.valueB, isWin: spec.winner === 'B' },
                  ].map((cell, cIdx) => (
                    <div
                      key={cIdx}
                      style={{
                        padding: isVertical ? '22px 24px' : '16px 24px',
                        borderRadius: RADIUS.md,
                        backgroundColor: cell.isWin ? LIGHT.winSoft : LIGHT.surface2,
                        border: `2px solid ${cell.isWin ? LIGHT.win : LIGHT.line}`,
                        color: cell.isWin ? LIGHT.winInk : LIGHT.ink,
                        fontSize: isVertical ? 28 : 24,
                        fontWeight: cell.isWin ? 700 : 500,
                        textAlign: 'center',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 10,
                      }}
                    >
                      {cell.isWin && <span style={{ color: LIGHT.win, fontWeight: 800 }}>✓</span>}
                      <span>{cell.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VerdictScene: React.FC<ComparisonProps> = ({
  productA,
  productB,
  specs,
  verdictTitle,
  verdictText,
  ctaUrl,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const anim = spring({ frame, fps, config: { damping: 200, stiffness: 180 } });
  const scoreA = specs.filter((s) => s.winner === 'A').length;
  const scoreB = specs.filter((s) => s.winner === 'B').length;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT.bg,
        fontFamily,
        justifyContent: 'center',
        alignItems: 'center',
        padding: isVertical ? '80px 56px' : '64px 120px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: isVertical ? 960 : 1400,
          backgroundColor: LIGHT.surface,
          borderRadius: RADIUS.xl,
          border: `2px solid ${LIGHT.line}`,
          boxShadow: '0 18px 44px rgba(0,0,0,0.08)',
          padding: isVertical ? '64px 48px' : '56px 72px',
          textAlign: 'center',
          opacity: anim,
          transform: `scale(${interpolate(anim, [0, 1], [0.95, 1])})`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '10px 24px',
            borderRadius: RADIUS.pill,
            backgroundColor: LIGHT.winSoft,
            color: LIGHT.winInk,
            fontSize: isVertical ? 24 : 20,
            fontWeight: 700,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          ✓ VEREDITO FINAL
        </div>

        <div
          style={{
            fontSize: isVertical ? 64 : 62,
            fontWeight: 800,
            color: LIGHT.ink,
            letterSpacing: '-0.03em',
            marginBottom: 24,
          }}
        >
          {verdictTitle}
        </div>

        {/* Score Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 24,
            padding: '16px 36px',
            borderRadius: RADIUS.pill,
            backgroundColor: LIGHT.sectionCompareBg,
            border: `2px solid ${LIGHT.sectionCompareBorder}`,
            marginBottom: 32,
            fontSize: isVertical ? 30 : 28,
            fontWeight: 700,
            color: LIGHT.ink,
          }}
        >
          <span>{productA}: <strong style={{ color: LIGHT.primary }}>{scoreA}</strong></span>
          <span style={{ color: LIGHT.muted }}>•</span>
          <span>{productB}: <strong style={{ color: LIGHT.primary }}>{scoreB}</strong></span>
        </div>

        <div
          style={{
            fontSize: isVertical ? 36 : 32,
            lineHeight: 1.45,
            color: LIGHT.ink2,
            maxWidth: 1000,
            margin: '0 auto 44px auto',
          }}
        >
          {verdictText}
        </div>

        {/* Floating Dark Dock CTA */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 20,
            padding: '18px 36px',
            borderRadius: RADIUS.pill,
            backgroundColor: LIGHT.dockBg,
            color: LIGHT.dockInk,
            fontSize: isVertical ? 30 : 26,
            fontWeight: 600,
          }}
        >
          <span>Compare completo em</span>
          <span
            style={{
              padding: '8px 22px',
              borderRadius: RADIUS.pill,
              backgroundColor: LIGHT.dockCta,
              color: '#ffffff',
              fontWeight: 700,
            }}
          >
            {ctaUrl}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ComparisonVideo: React.FC<ComparisonProps> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT.bg }}>
      {props.audioSrc ? <Audio src={props.audioSrc} /> : null}
      <Sequence from={0} durationInFrames={75}>
        <IntroScene {...props} />
      </Sequence>
      <Sequence from={75} durationInFrames={150}>
        <SpecsScene {...props} />
      </Sequence>
      <Sequence from={225} durationInFrames={75}>
        <VerdictScene {...props} />
      </Sequence>
    </AbsoluteFill>
  );
};
