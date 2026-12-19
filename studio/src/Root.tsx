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
import { ShortsCompareVector } from './ShortsCompareVector';
import { ShortsTutorialAlertaPreco } from './ShortsTutorialAlertaPreco';
import words18ProVsS26 from '../public/iphone18_pro_vs_s26/voice_full.words.json';
import words18PmVsS26u from '../public/iphone18_pm_vs_s26u/voice_full.words.json';
import wordsNotebookDellLenovo from '../public/notebook_lenovo_vs_dell/voice_full.words.json';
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
      <Composition
        id="ShortsIphone18ProVsS26"
        component={ShortsCompareVector}
        durationInFrames={1538}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          audioFile: 'iphone18_pro_vs_s26/voice_full.mp3',
          words: words18ProVsS26,
          urlLabel: 'comparadois.com.br/celular/apple-iphone-18-pro-vs-samsung-galaxy-s26',
          hookEndFrame: 285,
          sceneStartsSec: [9.5, 18.3, 30.1, 38.5, 43.7],
          scrollKeyframes: [545, 900, 1140, 1305],
          hook: {
            title: 'iPhone 18 Pro vs Galaxy S26',
            leftShort: '18 Pro',
            rightShort: 'Galaxy S26',
            leftPill: 'A20 Pro',
            rightPill: 'R$ 4.199',
            priceDiffLabel: 'Diferença de preço:',
            priceDiffValue: 'R$ 7.440',
            bottomTag: '✓ Galaxy S26 sai 64% mais barato e já tem 12 GB RAM!',
          },
          left: {
            name: 'Apple iPhone 18 Pro',
            shortName: 'iPhone 18 Pro',
            price: 'R$ 11.639,00',
            priceShort: 'R$ 11.639',
            imageFile: 'iphone18_pro_vs_s26/iphone18_pro.webp',
            badge: '8 DE 14 SPECS',
            meta: 'Novo · Mercado Livre',
            wins: 8,
            score: '4,1',
            isCheaper: false,
            isWinner: false,
          },
          right: {
            name: 'Samsung Galaxy S26',
            shortName: 'Galaxy S26',
            price: 'R$ 4.199,00',
            priceShort: 'R$ 4.199',
            imageFile: 'iphone18_pro_vs_s26/galaxy_s26.webp',
            badge: 'MENOR PREÇO · -64%',
            meta: 'Novo · Mercado Livre',
            wins: 6,
            score: '9,2',
            isCheaper: true,
            isWinner: true,
          },
          totalSpecs: 14,
          diffPercent: '64%',
          diffAmount: 'R$ 7.440',
          verdictTitle: 'Samsung Galaxy S26 é a escolha mais equilibrada',
          verdictBullets: [
            'Galaxy S26 lidera em custo-benefício (9,2 contra 4,1)',
            'iPhone 18 Pro vence em 8 de 14 especificações',
            'Galaxy S26 está 64% mais barato (- R$ 7.440)',
          ],
          sections: {
            perfRows: [
              { label: 'Processador', leftVal: 'Apple A20 Pro', rightVal: 'Exynos 2600', win: 'none' },
              { label: 'Benchmark AnTuTu', leftVal: '2.850.000 pts', rightVal: '2.480.000 pts', win: 'left' },
              { label: 'Geekbench Multi', leftVal: '12.550 pts', rightVal: '8.950 pts', win: 'left' },
              { label: 'RAM / Armazenamento', leftVal: '12 GB · 256 GB', rightVal: '12 GB · 256 GB', win: 'tie' },
            ],
            camBatRows: [
              { label: 'Câmera principal / Vídeo', leftVal: '48 MP · 4K 120fps', rightVal: '50 MP · 8K 30fps', win: 'right' },
              { label: 'Câmera frontal', leftVal: '18 MP', rightVal: '12 MP', win: 'left' },
              { label: 'Bateria / Recarga', leftVal: '4.288 mAh · 60 W', rightVal: '4.300 mAh · 25 W', win: 'right' },
            ],
            screenDimRows: [
              { label: 'Tela / Taxa', leftVal: '6,3" 120 Hz · 3.000 nits', rightVal: '6,3" 120 Hz · 2.600 nits', win: 'left' },
              { label: 'Wi-Fi / Proteção', leftVal: 'Wi-Fi 7 · IP68', rightVal: 'Wi-Fi 7 · IP68', win: 'tie' },
              { label: 'Peso / Espessura', leftVal: '211 g · 0,88 cm', rightVal: '164 g · 0,72 cm', win: 'right' },
            ],
          },
          brolls: {
            priceBarLeftPct: 100,
            priceBarRightPct: 36,
            chipTitle: 'A20',
            chipSub: 'PRO',
            chipHeadline: '2,85M AnTuTu · 60 W · 3.000 nits',
            chipCardLeft: { label: 'iPhone 18 Pro ✓', value: 'A20 Pro · 4,93 GHz', accent: true },
            chipCardRight: { label: 'Galaxy S26', value: '2,48M · 12 GB RAM' },
            camCard: { eyebrow: '3 CÂMERAS S26', value: '50 MP · 8K', sub: 'iPhone: 48 MP · 18 MP front' },
            batCard: { eyebrow: 'BATERIA PARELHA', value: '4.300 mAh', sub: 'iPhone recarga 60 W' },
            screenBadgeTop: '164 g',
            screenBadgeBottom: '0,72 cm',
            screenEyebrow: 'LEVE E COMPLETO NO S26',
            screenHeadline: '6,3" 120 Hz · 12 GB RAM · Wi-Fi 7',
            screenTags: ['256 GB nos dois', '50 MP · 8K', 'S26: 164 g ✓'],
            winnerScore: '9,2',
            winnerHeadline: 'Galaxy S26: 64% mais barato!',
            ctaQuestion: 'Qual dos dois você levava? 👇',
          },
        }}
      />
      <Composition
        id="ShortsIphone18ProMaxVsS26Ultra"
        component={ShortsCompareVector}
        durationInFrames={1550}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          audioFile: 'iphone18_pm_vs_s26u/voice_full.mp3',
          words: words18PmVsS26u,
          urlLabel: 'comparadois.com.br/celular/apple-iphone-18-pro-max-vs-samsung-galaxy-s26-ultra',
          hookEndFrame: 327,
          sceneStartsSec: [10.9, 20.0, 30.5, 37.5, 44.7],
          scrollKeyframes: [595, 910, 1120, 1335],
          hook: {
            title: '18 Pro Max vs S26 Ultra',
            leftShort: '18 Pro Max',
            rightShort: 'S26 Ultra',
            leftPill: '5.567 mAh',
            rightPill: '200 MP',
            priceDiffLabel: 'Diferença de preço:',
            priceDiffValue: 'R$ 5.610',
            bottomTag: '✓ S26 Ultra vence 8 de 15 specs e sai 44% mais barato!',
          },
          left: {
            name: 'Apple iPhone 18 Pro Max',
            shortName: '18 Pro Max',
            price: 'R$ 12.609,00',
            priceShort: 'R$ 12.609',
            imageFile: 'iphone18_pm_vs_s26u/iphone18_promax.webp',
            badge: '7 DE 15 SPECS',
            meta: 'Novo · Mercado Livre',
            wins: 7,
            score: '5,5',
            isCheaper: false,
            isWinner: false,
          },
          right: {
            name: 'Samsung Galaxy S26 Ultra',
            shortName: 'S26 Ultra',
            price: 'R$ 6.999,00',
            priceShort: 'R$ 6.999',
            imageFile: 'iphone18_pm_vs_s26u/galaxy_s26_ultra.webp',
            badge: 'MENOR PREÇO · -44%',
            meta: 'Novo · Mercado Livre',
            wins: 8,
            score: '9,6',
            isCheaper: true,
            isWinner: true,
          },
          totalSpecs: 15,
          diffPercent: '44%',
          diffAmount: 'R$ 5.610',
          verdictTitle: 'Samsung Galaxy S26 Ultra é a escolha mais equilibrada',
          verdictBullets: [
            'Galaxy S26 Ultra lidera em custo-benefício (9,6 contra 5,5)',
            'Galaxy S26 Ultra vence em 8 de 15 especificações',
            'Galaxy S26 Ultra está 44% mais barato (- R$ 5.610)',
          ],
          sections: {
            perfRows: [
              { label: 'Processador', leftVal: 'Apple A20 Pro', rightVal: 'Snapdragon 8 Elite G5', win: 'none' },
              { label: 'Benchmark AnTuTu', leftVal: '2.920.000 pts', rightVal: '3.200.000 pts', win: 'right' },
              { label: 'Geekbench Multi', leftVal: '12.650 pts', rightVal: '10.850 pts', win: 'left' },
              { label: 'RAM / Armazenamento', leftVal: '12 GB · 256 GB', rightVal: '12 GB · 256 GB', win: 'tie' },
            ],
            camBatRows: [
              { label: 'Câmeras traseiras', leftVal: '3 lentes · 48 MP', rightVal: '4 lentes · 200 MP', win: 'right' },
              { label: 'Vídeo / Frontal', leftVal: '4K 120fps · 18 MP', rightVal: '8K 30fps · 12 MP', win: 'right' },
              { label: 'Bateria / Recarga', leftVal: '5.567 mAh · 60 W', rightVal: '5.000 mAh · 45 W', win: 'left' },
            ],
            screenDimRows: [
              { label: 'Tela 6,9" 120 Hz', leftVal: '2868×1320 · 3.000 nits', rightVal: 'QHD+ 3120×1440', win: 'right' },
              { label: 'Conectividade', leftVal: 'Wi-Fi 7 · BT 6.0', rightVal: 'Wi-Fi 7 · BT 5.4', win: 'left' },
              { label: 'Peso / Espessura', leftVal: '249 g · 0,88 cm', rightVal: '218 g · 0,82 cm', win: 'right' },
            ],
          },
          brolls: {
            priceBarLeftPct: 100,
            priceBarRightPct: 56,
            chipTitle: 'SD 8',
            chipSub: 'ELITE G5',
            chipHeadline: '3,2M AnTuTu · Tela 6,9" QHD+',
            chipCardLeft: { label: '18 Pro Max', value: 'A20 Pro · 2,92M' },
            chipCardRight: { label: 'S26 Ultra ✓', value: '3,20M AnTuTu', accent: true },
            camCard: { eyebrow: '4 LENTES ULTRA', value: '200 MP · 8K', sub: '31 g mais leve (218 g)' },
            batCard: { eyebrow: 'FORÇA DO IPHONE', value: '5.567 mAh', sub: 'Recarga 60 W vs 45 W' },
            screenBadgeTop: '60 W',
            screenBadgeBottom: '5.567 mAh',
            screenEyebrow: 'RESPOSTA DO IPHONE 18 PRO MAX',
            screenHeadline: 'Bateria maior + 3.000 nits + 18 MP',
            screenTags: ['5.567 mAh ✓', 'Recarga 60 W ✓', 'Frontal 18 MP ✓'],
            winnerScore: '9,6',
            winnerHeadline: 'S26 Ultra: 44% mais barato!',
            ctaQuestion: 'Qual desses dois você levava? 👇',
          },
        }}
      />
      <Composition
        id="ShortsDellVsLenovoNotebook"
        component={ShortsCompareVector}
        durationInFrames={1440}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          category: 'notebook' as const,
          audioFile: 'notebook_lenovo_vs_dell/voice_full.mp3',
          words: wordsNotebookDellLenovo,
          urlLabel: 'comparadois.com.br/notebook/dell-inspiron-15-vs-lenovo-ideapad-slim-3',
          hookEndFrame: 366,
          sceneStartsSec: [12.2, 19.4, 28.0, 36.1, 39.6],
          scrollKeyframes: [580, 840, 1080, 1185],
          hook: {
            title: 'Dell Inspiron 15 vs IdeaPad Slim 3',
            leftShort: 'Dell Inspiron 15',
            rightShort: 'IdeaPad Slim 3',
            leftPill: '16 GB · 512 GB',
            rightPill: 'R$ 3.899',
            priceDiffLabel: 'Diferença de preço:',
            priceDiffValue: 'R$ 1.400',
            bottomTag: '✓ Dell tem dobro de RAM/SSD · Lenovo sai 26% mais barato!',
          },
          left: {
            name: 'Dell Inspiron 15',
            shortName: 'Dell Inspiron 15',
            price: 'R$ 5.299,00',
            priceShort: 'R$ 5.299',
            imageFile: 'notebook_lenovo_vs_dell/dell_inspiron_15.webp',
            badge: '5 DE 7 SPECS',
            meta: 'Novo · Mercado Livre',
            wins: 5,
            score: '7,5',
            isCheaper: false,
            isWinner: false,
          },
          right: {
            name: 'Lenovo IdeaPad Slim 3',
            shortName: 'IdeaPad Slim 3',
            price: 'R$ 3.899,00',
            priceShort: 'R$ 3.899',
            imageFile: 'notebook_lenovo_vs_dell/lenovo_ideapad_slim_3.webp',
            badge: 'MENOR PREÇO · -26%',
            meta: 'Novo · Mercado Livre',
            wins: 2,
            score: '8,6',
            isCheaper: true,
            isWinner: true,
          },
          totalSpecs: 7,
          diffPercent: '26%',
          diffAmount: 'R$ 1.400',
          verdictTitle: 'Lenovo IdeaPad Slim 3 é a escolha mais equilibrada',
          verdictBullets: [
            'Lenovo lidera em custo-benefício (8,6 contra 7,5)',
            'Dell Inspiron 15 vence em 5 de 7 specs (16 GB RAM · 512 GB SSD)',
            'Lenovo está 26% mais barato (- R$ 1.400) e tem 9 h de bateria',
          ],
          sections: {
            perfRows: [
              { label: 'Processador', leftVal: 'Core i5-1335U', rightVal: 'Ryzen 5 7520U', win: 'none' },
              { label: 'Núcleos / Clock máx.', leftVal: '10 núcleos · 4,6 GHz', rightVal: '4 núcleos · 4,3 GHz', win: 'left' },
              { label: 'Memória RAM', leftVal: '16 GB', rightVal: '8 GB', win: 'left' },
              { label: 'Armazenamento SSD', leftVal: '512 GB', rightVal: '256 GB', win: 'left' },
            ],
            camBatRows: [
              { label: 'Placa de vídeo', leftVal: 'Intel Iris Xe', rightVal: 'AMD Radeon 610M', win: 'none' },
              { label: 'Autonomia de bateria', leftVal: '8 horas', rightVal: '9 horas', win: 'right' },
              { label: 'Peso / Espessura', leftVal: '1,65 kg · 1,85 cm', rightVal: '1,62 kg · 1,99 cm', win: 'right' },
            ],
            screenDimRows: [
              { label: 'Tela 15,6" Full HD', leftVal: 'WVA Antirreflexo', rightVal: 'Painel IPS', win: 'tie' },
              { label: 'Conexões / Wi-Fi', leftVal: '3 USB · HDMI · Wi-Fi 6', rightVal: '3 USB · HDMI · Wi-Fi 6', win: 'tie' },
              { label: 'Sistema / Teclado', leftVal: 'Win 11 · Numérico', rightVal: 'Win 11 · Numérico', win: 'tie' },
            ],
          },
          brolls: {
            priceBarLeftPct: 100,
            priceBarRightPct: 74,
            chipTitle: 'i5',
            chipSub: '10 CORES',
            chipHeadline: 'Dobro de RAM (16 GB) e SSD (512 GB)',
            chipCardLeft: { label: 'Dell Inspiron 15 ✓', value: '16 GB · 512 GB', accent: true },
            chipCardRight: { label: 'IdeaPad Slim 3', value: '8 GB · 256 GB' },
            camCard: { eyebrow: 'RYZEN 5 + IPS', value: 'Full HD IPS', sub: '1,62 kg na mochila' },
            batCard: { eyebrow: 'MAIS BATERIA', value: '9 horas', sub: 'vs 8 h no Dell' },
            screenBadgeTop: '15,6"',
            screenBadgeBottom: 'Wi-Fi 6',
            screenEyebrow: 'IGUAIS NO DIA A DIA',
            screenHeadline: 'Windows 11 · HDMI · Teclado Numérico',
            screenTags: ['Tela 15,6" FHD', '3 Portas USB', 'Wi-Fi 6 ✓'],
            winnerScore: '8,6',
            winnerHeadline: 'IdeaPad Slim 3: 26% mais barato!',
            ctaQuestion: 'Qual dos dois você levava? 👇',
          },
        }}
      />
      <Composition
        id="ShortsTutorialAlertaPreco"
        component={ShortsTutorialAlertaPreco}
        durationInFrames={1342}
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
      <Still
        id="InstagramIphone18ProVsS26"
        component={InstagramPostCard}
        width={1080}
        height={1350}
        defaultProps={{
          mode: 'compare' as const,
          eyebrow: 'DUELO COMPARADOIS',
          title: 'iPhone 18 Pro vs Galaxy S26',
          left: {
            name: 'iPhone 18 Pro',
            price: 'R$ 11.639',
            score: '4,1/10',
            imageFile: 'iphone18_pro_vs_s26/iphone18_pro.webp',
            badge: '8/14 SPECS',
          },
          right: {
            name: 'Galaxy S26',
            price: 'R$ 4.199',
            score: '9,2/10',
            imageFile: 'iphone18_pro_vs_s26/galaxy_s26.webp',
            badge: 'CUSTO-BENEFÍCIO',
            winner: true,
          },
          highlights: [
            'Galaxy S26 sai 64% mais barato (- R$ 7.440 no bolso)',
            'S26 entrega 12 GB RAM, 50 MP em 8K, 4.300 mAh e pesa só 164 g',
            'iPhone 18 Pro lidera no chip A20 Pro (2,85M) e recarga 60 W',
          ],
          footerNote: 'Veredito: Galaxy S26 é a escolha mais equilibrada',
        }}
      />
      <Still
        id="InstagramIphone18ProMaxVsS26Ultra"
        component={InstagramPostCard}
        width={1080}
        height={1350}
        defaultProps={{
          mode: 'compare' as const,
          eyebrow: 'DUELO COMPARADOIS',
          title: '18 Pro Max vs Galaxy S26 Ultra',
          left: {
            name: '18 Pro Max',
            price: 'R$ 12.609',
            score: '5,5/10',
            imageFile: 'iphone18_pm_vs_s26u/iphone18_promax.webp',
            badge: '7/15 SPECS',
          },
          right: {
            name: 'S26 Ultra',
            price: 'R$ 6.999',
            score: '9,6/10',
            imageFile: 'iphone18_pm_vs_s26u/galaxy_s26_ultra.webp',
            badge: 'CUSTO-BENEFÍCIO',
            winner: true,
          },
          highlights: [
            'Galaxy S26 Ultra vence 8/15 specs e sai 44% mais barato (- R$ 5.610)',
            'S26 Ultra traz 3,2M AnTuTu, 4 câmeras (200 MP · 8K) e tela QHD+',
            '18 Pro Max responde com bateria 5.567 mAh, 60 W e 3.000 nits',
          ],
          footerNote: 'Veredito: Galaxy S26 Ultra é a escolha mais equilibrada',
        }}
      />
      <Still
        id="InstagramDellVsLenovoNotebook"
        component={InstagramPostCard}
        width={1080}
        height={1350}
        defaultProps={{
          mode: 'compare' as const,
          eyebrow: 'DUELO NOTEBOOKS',
          title: 'Dell Inspiron 15 vs IdeaPad Slim 3',
          left: {
            name: 'Dell Inspiron 15',
            price: 'R$ 5.299',
            score: '7,5/10',
            imageFile: 'notebook_lenovo_vs_dell/dell_inspiron_15.webp',
            badge: '5/7 SPECS',
          },
          right: {
            name: 'IdeaPad Slim 3',
            price: 'R$ 3.899',
            score: '8,6/10',
            imageFile: 'notebook_lenovo_vs_dell/lenovo_ideapad_slim_3.webp',
            badge: 'CUSTO-BENEFÍCIO',
            winner: true,
          },
          highlights: [
            'Lenovo sai 26% mais barato (- R$ 1.400) e tem 9 h de bateria',
            'Dell entrega dobro de RAM (16 GB), dobro de SSD (512 GB) e Core i5 10 núcleos',
            'Os dois trazem tela 15,6" Full HD, Windows 11, Wi-Fi 6 e teclado numérico',
          ],
          footerNote: 'Veredito: IdeaPad Slim 3 é a escolha mais equilibrada',
        }}
      />
      <Still
        id="InstagramTutorialAlertaPreco"
        component={InstagramPostCard}
        width={1080}
        height={1350}
        defaultProps={{
          mode: 'single' as const,
          eyebrow: 'DICA COMPARADOIS',
          title: 'Pare de dar F5: crie seu Alerta de Preço!',
          price: 'R$ 7.297',
          priceSub: 'Exemplo: Apple MacBook Air 13 M3',
          imageFile: 'tutorial_alerta_macbook/macbook_air_m3.webp',
          highlights: [
            { label: 'Passo 1 · Salvar', value: 'Clique em ♡ Favoritar', accent: true },
            { label: 'Passo 2 · Meta', value: 'Defina quanto quer pagar', accent: true },
            { label: 'Histórico Real', value: 'Veja se vale comprar agora' },
            { label: 'Painel da Conta', value: '100% grátis e sem F5' },
          ],
          footerNote: 'Meta sugerida: R$ 6.567 (-10%)',
        }}
      />
    </>
  );
};
