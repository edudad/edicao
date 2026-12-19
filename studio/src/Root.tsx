import React from 'react';
import { Composition, Still } from 'remotion';
import { ComparisonVideo } from './ComparisonVideo';
import { ShortsIphone17 } from './ShortsIphone17';
import { ShortsIphone17V2 } from './ShortsIphone17V2';
import { ShortsIphone17V3 } from './ShortsIphone17V3';
import { ShortsEduardo } from './ShortsEduardo';
import { ShortsEduardoSplit } from './ShortsEduardoSplit';
import { ShortsEduardoDinamico } from './ShortsEduardoDinamico';
import { ShortsIphone17Final } from './ShortsIphone17Final';
import { ShortsIphone17Broll } from './ShortsIphone17Broll';
import { ShortsIphone17RealFinal } from './ShortsIphone17RealFinal';
import { OutroComparadois9x16 } from './OutroComparadois9x16';
import { ShortsIphone18ProMax } from './ShortsIphone18ProMax';
import { InstagramPostCard } from './InstagramPostCard';
import { ShortsIphone17VsProVector } from './ShortsIphone17VsProVector';
import { DEFAULT_COMPARISON_PROPS } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ComparisonYoutube"
        component={ComparisonVideo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_COMPARISON_PROPS}
      />
      <Composition
        id="ComparisonShorts"
        component={ComparisonVideo}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={DEFAULT_COMPARISON_PROPS}
      />
      <Composition
        id="ShortsIphone17"
        component={ShortsIphone17}
        durationInFrames={1275}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsIphone17V2"
        component={ShortsIphone17V2}
        durationInFrames={1302}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsIphone17V3"
        component={ShortsIphone17V3}
        durationInFrames={1338}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsEduardoPip"
        component={ShortsEduardo}
        durationInFrames={1314}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ avatarMode: 'pip' as const }}
      />
      <Composition
        id="ShortsEduardoAiVideo"
        component={ShortsEduardo}
        durationInFrames={1314}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ avatarMode: 'ai-video' as const }}
      />
      <Composition
        id="ShortsSplitOmniNative"
        component={ShortsEduardoSplit}
        durationInFrames={1206}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ variant: 'omni-native' as const }}
      />
      <Composition
        id="ShortsSplitWav2Lip"
        component={ShortsEduardoSplit}
        durationInFrames={1300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ variant: 'wav2lip' as const }}
      />
      <Composition
        id="ShortsEduardoDinamico"
        component={ShortsEduardoDinamico}
        durationInFrames={1206}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ layout: 'dynamic-alternating' as const }}
      />
      <Composition
        id="ShortsEduardoNormal"
        component={ShortsEduardoDinamico}
        durationInFrames={1314}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ layout: 'normal-full-site' as const }}
      />
      <Composition
        id="ShortsIphone17Final"
        component={ShortsIphone17Final}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsIphone17Broll"
        component={ShortsIphone17Broll}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsIphone17RealFinal"
        component={ShortsIphone17RealFinal}
        durationInFrames={1407}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OutroComparadois9x16"
        component={OutroComparadois9x16}
        durationInFrames={200}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsIphone18ProMax"
        component={ShortsIphone18ProMax}
        durationInFrames={1583}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsIphone17VsProVector"
        component={ShortsIphone17VsProVector}
        durationInFrames={1484}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="InstagramIphone18ProMax"
        component={InstagramPostCard}
        width={1080}
        height={1350}
        defaultProps={{
          mode: 'single' as const,
          eyebrow: 'NOVO LANÇAMENTO',
          title: 'iPhone 18 Pro Max: vale mais de R$ 12.600?',
          price: 'R$ 12.609',
          priceSub: 'Menor preço hoje · Mercado Livre',
          imageFile: 'iphone18/iphone18_promax.webp',
          highlights: [
            { label: 'Chip & Desempenho', value: 'A20 Pro · 2,92M AnTuTu', accent: true },
            { label: 'Bateria & Recarga', value: '5.567 mAh · 60 W', accent: true },
            { label: 'Câmeras & Vídeo', value: '3× 48 MP · 4K 120 fps' },
            { label: 'Tela & Conexão', value: '6,9" 120 Hz · Wi-Fi 7' },
          ],
          footerNote: '+ R$ 2.793 vs iPhone 17 Pro Max',
        }}
      />
      <Still
        id="InstagramIphone17VsProMax"
        component={InstagramPostCard}
        width={1080}
        height={1350}
        defaultProps={{
          mode: 'compare' as const,
          eyebrow: 'DUELO COMPARADOIS',
          title: 'iPhone 17 vs iPhone 17 Pro Max',
          left: {
            name: 'iPhone 17',
            price: 'R$ 5.909',
            score: '9,3/10',
            imageFile: 'iphone17/iphone17.webp',
            badge: 'CUSTO-BENEFÍCIO',
            winner: true,
          },
          right: {
            name: '17 Pro Max',
            price: 'R$ 10.069',
            score: '6,2/10',
            imageFile: 'iphone17/iphone17_promax.webp',
            badge: '5/7 SPECS',
          },
          highlights: [
            'Os dois já têm tela OLED LTPO de 120 Hz e 3.000 nits',
            'iPhone 17 sai 41% mais barato (- R$ 4.159 no bolso)',
            'Pro Max entrega 12 GB RAM, 3 câmeras e 4.823 mAh',
          ],
          footerNote: 'Veredito: iPhone 17 é a escolha mais equilibrada',
        }}
      />
      <Still
        id="InstagramIphone17VsPro"
        component={InstagramPostCard}
        width={1080}
        height={1350}
        defaultProps={{
          mode: 'compare' as const,
          eyebrow: 'DUELO COMPARADOIS',
          title: 'iPhone 17 vs iPhone 17 Pro',
          left: {
            name: 'iPhone 17',
            price: 'R$ 5.828',
            score: '9,6/10',
            imageFile: 'iphone17_vs_pro/iphone17.webp',
            badge: 'CUSTO-BENEFÍCIO',
            winner: true,
          },
          right: {
            name: '17 Pro',
            price: 'R$ 9.138',
            score: '6,7/10',
            imageFile: 'iphone17_vs_pro/iphone17_pro.webp',
            badge: '6/8 SPECS',
          },
          highlights: [
            'Exatamente a mesma tela 6,3" OLED de 120 Hz e 3.000 nits',
            'iPhone 17 sai 36% mais barato (- R$ 3.310) e pesa só 177 g',
            '17 Pro traz chip A19 Pro, 12 GB RAM, 3 câmeras e 4K 120 fps',
          ],
          footerNote: 'Veredito: iPhone 17 é a escolha mais equilibrada',
        }}
      />
    </>
  );
};
