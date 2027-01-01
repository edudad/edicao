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
import { ShortsDolphinVsTeraMotion } from './ShortsDolphinVsTeraMotion';
import { ShortsWatchMotion } from './ShortsWatchMotion';
import { ShortsLavaLoucasMotion } from './ShortsLavaLoucasMotion';
import { ShortsVentiladorMotion } from './ShortsVentiladorMotion';
import { ShortsTvOledMotion } from './ShortsTvOledMotion';
import { ShortsVentiladorPasMotion } from './ShortsVentiladorPasMotion';
import { ShortsVentiladorVet6Motion } from './ShortsVentiladorVet6Motion';
import { ShortsTabletMotion } from './ShortsTabletMotion';
import { InstagramVentiladorV04 } from './InstagramVentiladorV04';
import { InstagramVentiladorPasV04 } from './InstagramVentiladorPasV04';
import { YoutubeMelhoresCelulares2026 } from './YoutubeMelhoresCelulares2026';
import { YoutubeCelulares2026HyperPreview } from './YoutubeCelulares2026HyperPreview';
import { YoutubeThumbCelulares2026 } from './YoutubeThumbCelulares2026';
import { YoutubeMelhoresClimatizadores2027 } from './YoutubeMelhoresClimatizadores2027';
import { YoutubeThumbClimatizadores2027 } from './YoutubeThumbClimatizadores2027';
import ytCelularesChapters from '../public/yt_melhores_celulares_2026/chapters.json';
import ytClimatizadoresChapters from '../public/yt_melhores_climatizadores_2027/chapters.json';
import { FeedPostTemplates } from './FeedPostTemplates';
import { FeedDesignLab10 } from './FeedDesignLab10';
import { FeedV04System } from './FeedV04System';
import words18ProVsS26 from '../public/iphone18_pro_vs_s26/voice_full.words.json';
import words18PmVsS26u from '../public/iphone18_pm_vs_s26u/voice_full.words.json';
import wordsNotebookDellLenovo from '../public/notebook_lenovo_vs_dell/voice_full.words.json';
import wordsDolphinVsTera from '../public/byd_dolphin_vs_vw_tera/voice_full.words.json';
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
      <Composition
        id="ShortsDolphinVsTeraMotion"
        component={ShortsDolphinVsTeraMotion}
        durationInFrames={1487}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsWatchMotion"
        component={ShortsWatchMotion}
        durationInFrames={1532}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsLavaLoucasMotion"
        component={ShortsLavaLoucasMotion}
        durationInFrames={1460}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsVentiladorMotion"
        component={ShortsVentiladorMotion}
        durationInFrames={1465}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsTvOledMotion"
        component={ShortsTvOledMotion}
        durationInFrames={1523}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsVentiladorPasMotion"
        component={ShortsVentiladorPasMotion}
        durationInFrames={1487}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsVentiladorVet6Motion"
        component={ShortsVentiladorVet6Motion}
        durationInFrames={1465}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsTabletMotion"
        component={ShortsTabletMotion}
        durationInFrames={1486}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="InstagramVentiladorVet6"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-compare' as const,
          eyebrow: 'GUIA DE COMPRA · VENTILADOR COLUNA 40 CM',
          headline: 'NÃO PAGUE O DOBRO!',
          alertPill: 'DIFERENÇA DE R$ 337 (-53%)',
          left: {
            pill: '🤫 25 dB · MOTOR DC 32 W',
            name: 'Arno Silence VET6',
            price: 'R$ 635',
            imageFile: 'arno_vet6_vs_mondial_vtx/arno_vet6.webp',
            photoMode: 'studio' as const,
            bullets: ['5 de 6 specs · 8 velocidades', 'Controle remoto + Timer + Bivolt'],
          },
          right: {
            pill: '🏆 MENOR PREÇO · -53%',
            name: 'Mondial VTX 8P',
            price: 'R$ 298',
            imageFile: 'arno_vet6_vs_mondial_vtx/mondial_vtx.webp',
            photoMode: 'studio' as const,
            highlightPill: '53% MAIS BARATO · NOTA 7,0/10',
            subNote: '8 pás · 78 m³/min · 5,8 kg',
          },
          questionBanner: 'SILÊNCIO DE 25 dB OU ECONOMIZAR R$ 337?',
          footerCta: 'COMENTE: QUAL SALVA O SEU VERÃO?',
        }}
      />
      <Still
        id="InstagramTabletIpadVsS9Fe"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'MELHOR TABLET 2026 · 10,9"',
          title: 'iPad 10 vs Tab S9 FE',
          cornerBadgeTop: 'DIFERENÇA',
          cornerBadgeValue: 'R$ 5',
          centerDividerLabel: 'MESMO PREÇO · 5 × 4',
          topItem: {
            pill: '🏆 CUSTO-BENEFÍCIO · NOTA 9,0/10',
            name: 'Galaxy Tab S9 FE',
            price: 'R$ 3.699',
            specs: '90 Hz · 6 GB RAM · 128 GB · 8.000 mAh',
            imageFile: 'ipad10_vs_tabs9fe/tab_s9_fe.webp',
            photoMode: 'studio' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '🍎 CHIP A14 BIONIC · iPadOS',
            name: 'Apple iPad 10ª Ger.',
            price: 'R$ 3.704',
            specs: '800k AnTuTu · 12 MP · 477 g · 64 GB',
            imageFile: 'ipad10_vs_tabs9fe/ipad_10.webp',
            photoMode: 'studio' as const,
            accent: 'blue' as const,
          },
          footerCta: 'COMENTE: IPAD OU ANDROID?',
        }}
      />
      <Still
        id="InstagramVentiladorV04"
        component={InstagramVentiladorV04}
        width={1080}
        height={1350}
      />
      <Still
        id="InstagramVentiladorPasV04"
        component={InstagramVentiladorPasV04}
        width={1080}
        height={1350}
      />
      <Still
        id="InstagramTvOledVsSamsung"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-compare' as const,
          eyebrow: 'DUELO OLED 55" 4K · TV',
          headline: 'NÃO PAGUE O DOBRO!',
          alertPill: 'DIFERENÇA DE R$ 4.214',
          left: {
            pill: '⚡ 3 DE 4 SPECS',
            name: 'LG OLED evo C4',
            price: 'R$ 9.840',
            imageFile: 'lg_oled_vs_samsung_oled/lg_oled_c4.webp',
            photoMode: 'studio' as const,
            bullets: ['OLED evo 144 Hz + Dolby Vision', 'Som 40 W (2×) · 3 USB'],
          },
          right: {
            pill: '🏆 MENOR PREÇO · -43%',
            name: 'Samsung S85H',
            price: 'R$ 5.626',
            imageFile: 'lg_oled_vs_samsung_oled/samsung_oled_s85h.webp',
            photoMode: 'studio' as const,
            highlightPill: '43% MAIS BARATA · NOTA 8,9/10',
            subNote: 'OLED 4K 120 Hz · 4 HDMI · 13 kg',
          },
          questionBanner: 'AS DUAS SÃO OLED 4K 55": VALE PAGAR R$ 4.214 A MAIS?',
          footerCta: 'COMENTE: QUAL VOCÊ COLOCAVA NA SALA?',
        }}
      />
      <Composition
        id="YoutubeMelhoresCelulares2026"
        component={YoutubeMelhoresCelulares2026}
        durationInFrames={ytCelularesChapters.totalFrames30fps}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YoutubeCelulares2026HyperPreview"
        component={YoutubeCelulares2026HyperPreview}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still
        id="YoutubeThumbCelulares2026"
        component={YoutubeThumbCelulares2026}
        width={1280}
        height={720}
      />
      <Composition
        id="YoutubeMelhoresClimatizadores2027"
        component={YoutubeMelhoresClimatizadores2027}
        durationInFrames={ytClimatizadoresChapters.totalFrames30fps}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still
        id="YoutubeThumbClimatizadores2027"
        component={YoutubeThumbClimatizadores2027}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortsDolphinVsTera"
        component={ShortsCompareVector}
        durationInFrames={1487}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          category: 'carro' as const,
          audioFile: 'byd_dolphin_vs_vw_tera/voice_full.mp3',
          words: wordsDolphinVsTera,
          urlLabel: 'comparadois.com.br/carro/byd-dolphin-mini-vs-volkswagen-tera-high-200-tsi',
          hookEndFrame: 230,
          sceneStartsSec: [7.7, 24.0, 37.5, 42.8, 46.8],
          scrollKeyframes: [465, 930, 1125, 1285],
          sectionTitles: {
            camBat: 'Motor & Desempenho',
            screenDim: 'Espaço & Segurança',
            scoreBox: 'Custo para rodar 1.000 km',
            scoreSuffix: '',
            priceHeader: 'CUSTO PARA RODAR 1.000 KM',
            winnerEyebrow: 'ECONOMIA PARA RODAR NO DIA A DIA',
            winnerUnit: 'mais barato',
          },
          hook: {
            title: 'Elétrico vs Combustão: custo por 1.000 km',
            leftShort: 'Elétrico · Dolphin',
            rightShort: 'Combustão · Tera',
            leftPill: 'R$ 138 / 1.000 km',
            rightPill: 'R$ 489 / 1.000 km',
            priceDiffLabel: 'Economia a cada 1.000 km:',
            priceDiffValue: 'R$ 351',
            bottomTag: '✓ Carro elétrico sai 72% mais barato para rodar!',
          },
          left: {
            name: 'BYD Dolphin Mini',
            shortName: 'Dolphin Mini',
            price: 'R$ 138 / 1.000 km',
            priceShort: 'R$ 138',
            imageFile: 'byd_dolphin_vs_vw_tera/dolphin_mini.webp',
            badge: 'ELÉTRICO · -72% CUSTO',
            meta: '65,5 km/l equiv. na cidade',
            wins: 4,
            score: 'R$ 138',
            isCheaper: true,
            isWinner: true,
          },
          right: {
            name: 'VW Tera High 200 TSI',
            shortName: 'VW Tera TSI',
            price: 'R$ 489 / 1.000 km',
            priceShort: 'R$ 489',
            imageFile: 'byd_dolphin_vs_vw_tera/vw_tera.jpg',
            badge: 'COMBUSTÃO · 8 DE 12 SPECS',
            meta: '12,2 km/l na cidade',
            wins: 8,
            score: 'R$ 489',
            isCheaper: false,
            isWinner: false,
          },
          totalSpecs: 12,
          diffPercent: '72%',
          diffAmount: 'R$ 351',
          verdictTitle: 'Elétrico economiza 72% para rodar todo dia',
          verdictBullets: [
            'Dolphin Mini gasta R$ 138 a cada 1.000 km (vs R$ 489 do Tera)',
            'Economia de R$ 351 por 1.000 km — mais de 3,5x mais barato',
            'Combustão (Tera) vence em estrada: 128 cv, 5 lugares e 350 L',
          ],
          sections: {
            perfRows: [
              { label: 'Custo para rodar 1.000 km', leftVal: 'R$ 138', rightVal: 'R$ 489', win: 'left' },
              { label: 'Consumo na cidade', leftVal: '65,5 km/l equiv.', rightVal: '12,2 km/l', win: 'left' },
              { label: 'Consumo na estrada', leftVal: '57,4 km/l equiv.', rightVal: '14,4 km/l', win: 'left' },
              { label: 'Combustível / Motor', leftVal: 'Elétrico (38 kWh)', rightVal: 'Flex 1.0 200 TSI', win: 'none' },
            ],
            camBatRows: [
              { label: 'Potência / Torque', leftVal: '75 cv · 13,8 kgfm', rightVal: '128 cv · 20,4 kgfm', win: 'right' },
              { label: 'Aceleração 0–100 km/h', leftVal: '14,9 s', rightVal: '9,8 s', win: 'right' },
              { label: 'Velocidade máxima', leftVal: '130 km/h', rightVal: '192 km/h', win: 'right' },
            ],
            screenDimRows: [
              { label: 'Porta-malas', leftVal: '230 L', rightVal: '350 L', win: 'right' },
              { label: 'Lugares', leftVal: '4 lugares', rightVal: '5 lugares', win: 'right' },
              { label: 'Segurança (Airbags / NCAP)', leftVal: '6 airbags · 5★', rightVal: '6 airbags · 5★', win: 'tie' },
            ],
          },
          brolls: {
            priceBarLeftPct: 28,
            priceBarRightPct: 100,
            chipTitle: '65,5',
            chipSub: 'KM/L EQ.',
            chipHeadline: 'Economia de R$ 351 a cada 1.000 km!',
            chipCardLeft: { label: 'Dolphin Mini ⚡ ✓', value: '65,5 km/l cidade', accent: true },
            chipCardRight: { label: 'VW Tera ⛽', value: '12,2 km/l cidade' },
            camCard: { eyebrow: 'VANTAGEM COMBUSTÃO', value: '128 cv · 9,8 s', sub: 'Mais fôlego na estrada' },
            batCard: { eyebrow: 'ESPAÇO NO TERA', value: '350 L · 5 lug.', sub: 'vs 230 L · 4 lug. Dolphin' },
            screenBadgeTop: '-72%',
            screenBadgeBottom: '1.000 km',
            screenEyebrow: 'PARA RODAR TODO DIA NA CIDADE',
            screenHeadline: 'Elétrico dá um banho no bolso!',
            screenTags: ['R$ 138 vs R$ 489', '6 airbags · 5★', 'Elétrico: -72% ✓'],
            winnerScore: '-72%',
            winnerHeadline: 'R$ 351 de economia por 1.000 km!',
            ctaQuestion: 'Elétrico ou combustão? Comenta! 👇',
          },
        }}
      />
      <Still
        id="InstagramIphone18ProMax"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'pros-cons' as const,
          eyebrow: 'VALE A PENA EM 2026?',
          eyebrowPill: 'RESUMO SINCERO',
          productName: 'iPhone 18 Pro Max',
          price: 'R$ 12.609',
          priceLabel: 'MENOR PREÇO',
          imageFile: 'iphone18/iphone18_promax.webp',
          photoMode: 'studio' as const,
          pros: [
            'Chip A20 Pro (2,92M AnTuTu)',
            'Bateria 5.567 mAh + 60 W',
            'Tela 6,9" 120 Hz · 3.000 nits',
            '3× 48 MP + vídeo 4K 120 fps',
          ],
          cons: [
            'Preço elevado: R$ 12.609',
            '+ R$ 2.793 vs 17 Pro Max',
            'Mais pesado na mão (249 g)',
            'Base ainda em 256 GB',
          ],
          verdictTitle: 'VEREDITO: EXCELENTE, MAS CARO',
          verdictSub: 'Crie alerta de preço abaixo de R$ 11.348',
          footerCta: 'SALVE ESTE POST PARA NÃO ESQUECER',
        }}
      />
      <Still
        id="InstagramIphone17VsProMax"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-compare' as const,
          eyebrow: 'ALERTA DE PREÇO · LINHA IPHONE 17',
          headline: 'NÃO COMPRE O ERRADO!',
          alertPill: 'DIFERENÇA DE R$ 4.159',
          left: {
            pill: '⚡ 5 DE 7 SPECS',
            name: '17 Pro Max',
            price: 'R$ 10.069',
            imageFile: 'iphone17/iphone17_promax.webp',
            photoMode: 'studio' as const,
            bullets: ['Tela 6,9" + 4.823 mAh', '12 GB RAM + 3 Câmeras'],
          },
          right: {
            pill: '🏆 MENOR PREÇO · -41%',
            name: 'iPhone 17',
            price: 'R$ 5.909',
            imageFile: 'iphone17/iphone17.webp',
            photoMode: 'studio' as const,
            highlightPill: '41% MAIS BARATO · NOTA 9,3/10',
            subNote: 'Mesma tela 120 Hz · 3.000 nits',
          },
          questionBanner: 'OS DOIS TÊM TELA 120 HZ: VALE PAGAR R$ 4.159 A MAIS?',
          footerCta: 'LEIA A LEGENDA ANTES DE DECIDIR',
        }}
      />
      <Still
        id="InstagramIphone17VsPro"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'COMPARAÇÃO DIRETA · APPLE',
          title: 'iPhone 17 vs 17 Pro',
          cornerBadgeTop: 'ECONOMIA',
          cornerBadgeValue: '-36%',
          centerDividerLabel: 'DUELO IPHONE 17',
          topItem: {
            pill: '🏆 CUSTO-BENEFÍCIO · NOTA 9,6/10',
            name: 'iPhone 17',
            price: 'R$ 5.828',
            specs: 'Mesma tela 6,3" 120 Hz · 177 g · - R$ 3.310',
            imageFile: 'iphone17_vs_pro/iphone17.webp',
            photoMode: 'studio' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '⚡ CHIP A19 PRO · 12 GB RAM',
            name: 'iPhone 17 Pro',
            price: 'R$ 9.138',
            specs: '3 Câmeras · 4K 120 fps · 6 de 8 specs',
            imageFile: 'iphone17_vs_pro/iphone17_pro.webp',
            photoMode: 'studio' as const,
            accent: 'blue' as const,
          },
          footerCta: 'COMENTE: QUAL VOCÊ ESCOLHE?',
        }}
      />
      <Still
        id="InstagramIphone18ProVsS26"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-compare' as const,
          eyebrow: 'ALERTA DE PREÇO · CELULARES',
          headline: 'NÃO COMPRE O ERRADO!',
          alertPill: 'DIFERENÇA DE R$ 7.440',
          left: {
            pill: '🍎 APPLE A20 PRO',
            name: 'iPhone 18 Pro',
            price: 'R$ 11.639',
            imageFile: 'iphone18_pro_vs_s26/iphone18_pro.webp',
            photoMode: 'studio' as const,
            bullets: ['2,85M AnTuTu · Recarga 60 W', '8 de 14 specs · Nota 4,1/10'],
          },
          right: {
            pill: '🏆 MENOR PREÇO · -64%',
            name: 'Galaxy S26',
            price: 'R$ 4.199',
            imageFile: 'iphone18_pro_vs_s26/galaxy_s26.webp',
            photoMode: 'studio' as const,
            highlightPill: '64% MAIS BARATO · NOTA 9,2/10',
            subNote: '12 GB RAM · 50 MP 8K · 164 g',
          },
          questionBanner: '12 GB RAM E 50 MP POR 64% MENOS: QUAL VOCÊ LEVA?',
          footerCta: 'LEIA A LEGENDA ANTES DE DECIDIR',
        }}
      />
      <Still
        id="InstagramIphone18ProMaxVsS26Ultra"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'COMPARAÇÃO DIRETA · FLAGSHIPS',
          title: '18 Pro Max vs S26 Ultra',
          cornerBadgeTop: 'DIFERENÇA',
          cornerBadgeValue: '-44%',
          centerDividerLabel: 'DUELO DE TOPOS DE LINHA',
          topItem: {
            pill: '🏆 CUSTO-BENEFÍCIO · NOTA 9,6/10',
            name: 'Galaxy S26 Ultra',
            price: 'R$ 6.999',
            specs: '200 MP · 8K · 3,20M AnTuTu · Tela QHD+',
            imageFile: 'iphone18_pm_vs_s26u/galaxy_s26_ultra.webp',
            photoMode: 'studio' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '⚡ CHIP A20 PRO · 5.567 MAH',
            name: 'iPhone 18 Pro Max',
            price: 'R$ 12.609',
            specs: 'Recarga 60 W · 3.000 nits · Frontal 18 MP',
            imageFile: 'iphone18_pm_vs_s26u/iphone18_promax.webp',
            photoMode: 'studio' as const,
            accent: 'blue' as const,
          },
          footerCta: 'COMENTE: QUAL DOS DOIS VOCÊ LEVA?',
        }}
      />
      <Still
        id="InstagramDellVsLenovoNotebook"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'DUELO DE NOTEBOOKS · 15,6" FHD',
          title: 'Dell vs Lenovo',
          cornerBadgeTop: 'ECONOMIA',
          cornerBadgeValue: '-26%',
          centerDividerLabel: 'DELL VS LENOVO',
          topItem: {
            pill: '🏆 CUSTO-BENEFÍCIO · NOTA 8,6/10',
            name: 'Lenovo IdeaPad Slim 3',
            price: 'R$ 3.899',
            specs: 'Ryzen 5 · Tela IPS · 9 h bateria · - R$ 1.400',
            imageFile: 'notebook_lenovo_vs_dell/lenovo_ideapad_slim_3.webp',
            photoMode: 'studio' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '⚡ 5 DE 7 SPECS · 16 GB RAM',
            name: 'Dell Inspiron 15',
            price: 'R$ 5.299',
            specs: 'Core i5 10 núcleos · 512 GB SSD · Wi-Fi 6',
            imageFile: 'notebook_lenovo_vs_dell/dell_inspiron_15.webp',
            photoMode: 'studio' as const,
            accent: 'blue' as const,
          },
          footerCta: 'COMENTE: MAIS RAM OU ECONOMIA?',
        }}
      />
      <Still
        id="InstagramTutorialAlertaPreco"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-single' as const,
          eyebrow: 'DICA COMPARADOIS · ECONOMIA REAL',
          headline: 'PARE DE DAR F5 NO PREÇO!',
          alertPill: 'ATIVE O ALERTA GRÁTIS',
          productName: 'MacBook Air 13 M3',
          price: 'R$ 7.297',
          priceSub: 'EXEMPLO NO SITE · MENOR PREÇO HOJE',
          imageFile: 'tutorial_alerta_macbook/macbook_air_m3.webp',
          photoMode: 'studio' as const,
          callouts: [
            { label: '♡ 1. Clique em Favoritar no produto', tone: 'blue' as const },
            { label: '🔔 2. Defina o valor que quer pagar', tone: 'green' as const },
            { label: '📊 Veja o histórico real de preços', tone: 'blue' as const },
            { label: '💸 Meta sugerida: R$ 6.567 (-10%)', tone: 'orange' as const },
          ],
          questionBanner: 'O SITE AVISA VOCÊ QUANDO O PREÇO CAIR!',
          footerCta: 'SALVE ESTE POST E TESTE GRÁTIS',
        }}
      />
      <Still
        id="InstagramDolphinVsTera"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'TESTE DE CUSTO · 1.000 KM',
          title: 'Elétrico vs Combustão',
          cornerBadgeTop: 'ECONOMIA',
          cornerBadgeValue: 'R$ 351',
          centerDividerLabel: 'DUELO POR 1.000 KM',
          topItem: {
            pill: '⚡ ELÉTRICO · 72% MAIS BARATO',
            name: 'BYD Dolphin Mini',
            price: 'R$ 138',
            specs: '65,5 km/l eq. cidade · 57,4 km/l estrada',
            imageFile: 'byd_dolphin_vs_vw_tera/dolphin_mini.webp',
            photoMode: 'cover' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '⛽ COMBUSTÃO · 1.0 TURBO',
            name: 'VW Tera High 200 TSI',
            price: 'R$ 489',
            specs: '12,2 km/l cidade · 128 cv · 5 lug. · 350 L',
            imageFile: 'byd_dolphin_vs_vw_tera/vw_tera.jpg',
            photoMode: 'cover' as const,
            accent: 'orange' as const,
          },
          footerCta: 'QUAL VOCÊ COLOCAVA NA GARAGEM?',
        }}
      />
      <Still
        id="InstagramAppleWatchVsGarmin"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'COMPARATIVO DIRETO · SMARTWATCH',
          title: 'Apple Watch vs Garmin',
          cornerBadgeTop: 'ECONOMIA',
          cornerBadgeValue: '-18%',
          centerDividerLabel: 'DUELO SMARTWATCHES',
          topItem: {
            pill: '🏆 CUSTO-BENEFÍCIO · NOTA 8,4/10',
            name: 'Garmin Forerunner 265',
            price: 'R$ 2.607',
            specs: '13 dias de bateria · 30 esportes · Android e iOS',
            imageFile: 'apple_watch_vs_garmin/garmin_265.webp',
            photoMode: 'studio' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '⌚ 5 DE 7 SPECS · NOTA 7,6/10',
            name: 'Apple Watch Series 10',
            price: 'R$ 3.197',
            specs: 'Tela 1,96" · 2.000 nits · ECG · 18 h bateria',
            imageFile: 'apple_watch_vs_garmin/apple_watch_s10.webp',
            photoMode: 'studio' as const,
            accent: 'blue' as const,
          },
          footerCta: 'TELA APPLE OU 13 DIAS DE BATERIA NO GARMIN?',
        }}
      />
      <Still
        id="InstagramBrastempVsElectrolux"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-compare' as const,
          eyebrow: 'GUIA DE COMPRA · LAVA-LOUÇAS 8 SERVIÇOS',
          headline: 'NÃO COMPRE A ERRADA!',
          alertPill: 'ELECTROLUX VENCE 4×0 E CUSTA -R$ 149',
          left: {
            pill: '🍽️ 51 CM LARGURA',
            name: 'Brastemp BLF08BB',
            price: 'R$ 1.804',
            imageFile: 'brastemp_vs_electrolux/brastemp_blf08bb.webp',
            photoMode: 'studio' as const,
            bullets: ['5 programas · 50 dB · 8,5 L', 'Nota 7,8/10 · 4 cm mais estreita'],
          },
          right: {
            pill: '🏆 VENCE 4×0 · -8% PREÇO',
            name: 'Electrolux LB08E',
            price: 'R$ 1.655',
            imageFile: 'brastemp_vs_electrolux/electrolux_lb08e.webp',
            photoMode: 'studio' as const,
            highlightPill: 'NOTA 9,4/10 · 7 PROGRAMAS',
            subNote: 'Higienizar + 46 dB + 0,74 kWh',
          },
          questionBanner: 'MAIS RECURSOS E R$ 149 MAIS BARATA: QUAL VOCÊ LEVA?',
          footerCta: 'LEIA A LEGENDA ANTES DE DECIDIR',
        }}
      />
      <Still
        id="FeedTestIphone18ProMax"
        component={FeedPostTemplates}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'pros-cons' as const,
          eyebrow: 'VALE A PENA EM 2026?',
          eyebrowPill: 'RESUMO SINCERO',
          productName: 'IPHONE 18 PRO MAX',
          imageFile: 'iphone18/iphone18_promax.webp',
          pros: [
            'Chip A20 Pro (2,92M AnTuTu)',
            'Bateria de 5.567 mAh + 60 W',
            'Tela 6,9" OLED · 120 Hz · 3.000 nits',
            '3 câmeras 48 MP + 4K 120 fps',
          ],
          cons: [
            'Preço elevado: R$ 12.609',
            'R$ 2.793 acima do 17 Pro Max',
            'Mais pesado na mão (249 g)',
            'Armazenamento base de 256 GB',
          ],
          verdictTitle: 'VEREDITO: EXCELENTE, MAS CARO',
          verdictSub: 'Crie alerta de preço abaixo de R$ 11.348',
          highlightBadgeTop: 'MENOR PREÇO',
          highlightBadgeValue: 'R$ 12.609',
          footerCta: 'SALVE ESTE POST PARA NÃO ESQUECER',
        }}
      />
      <Still
        id="FeedTestAlertIphone17Pro"
        component={FeedPostTemplates}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert' as const,
          headlineTop: 'NÃO COMPRE',
          headlineBottom: 'O ERRADO!',
          alertBanner: 'DIFERENÇA DE R$ 3.310',
          left: {
            name: 'IPHONE 17 PRO',
            imageFile: 'iphone17_vs_pro/iphone17_pro.webp',
            price: 'R$ 9.138',
            sub: 'SÓ ELE TEM:',
            callouts: ['3 Câmeras + 4K 120 fps', 'Chip A19 Pro + 12 GB RAM'],
          },
          right: {
            name: 'IPHONE 17',
            imageFile: 'iphone17_vs_pro/iphone17.webp',
            price: 'R$ 5.828',
            sub: '36% MAIS BARATO · NOTA 9,6/10',
          },
          questionBanner: 'OS DOIS JÁ TÊM TELA 120 HZ: VALE A DIFERENÇA?',
          footerCta: 'LEIA A LEGENDA ANTES DE DECIDIR',
        }}
      />
      <Still
        id="FeedTestAlertSingleIphone18ProMax"
        component={FeedPostTemplates}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-single' as const,
          headlineTop: 'ATENÇÃO ANTES',
          headlineBottom: 'DE COMPRAR!',
          alertBanner: 'R$ 12.609 NO LANÇAMENTO',
          productName: 'IPHONE 18 PRO MAX',
          imageFile: 'iphone18/iphone18_promax.webp',
          price: 'R$ 12.609',
          priceSub: 'O QUE VOCÊ PRECISA SABER:',
          callouts: [
            { label: '⚡ Chip A20 Pro · 2,92M AnTuTu', highlight: 'blue' as const },
            { label: '🔋 Bateria 5.567 mAh · Recarga 60 W', highlight: 'green' as const },
            { label: '📸 3× 48 MP · 4K 120 fps · Wi-Fi 7', highlight: 'blue' as const },
            { label: '⚠️ + R$ 2.793 vs 17 Pro Max', highlight: 'orange' as const },
          ],
          questionBanner: 'VALE PAGAR MAIS DE R$ 12.600 NELE?',
          footerCta: 'LEIA A LEGENDA ANTES DE DECIDIR',
        }}
      />
      <Still
        id="FeedTestVsSplitIphone17Pro"
        component={FeedPostTemplates}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-split' as const,
          headerTitle: 'QUAL VALE MAIS A PENA?',
          headerPill: 'COMPARAÇÃO DIRETA',
          left: {
            name: 'IPHONE 17 PRO',
            imageFile: 'iphone17_vs_pro/iphone17_pro.webp',
            specs: [
              '⚡ Chip A19 Pro · 12 GB RAM',
              '📸 3 Câmeras · 4K 120 fps',
              '📱 Tela 6,3" OLED · 120 Hz',
            ],
            price: 'R$ 9.138',
          },
          right: {
            name: 'IPHONE 17',
            imageFile: 'iphone17_vs_pro/iphone17.webp',
            specs: [
              '📱 Mesma Tela 6,3" · 120 Hz',
              '🪶 Mais leve: apenas 177 g',
              '🏆 Nota 9,6/10 · -36% preço',
            ],
            price: 'R$ 5.828',
          },
          footerQuestion: 'COMENTE: QUAL VOCÊ ESCOLHE? 👇',
        }}
      />
      <Still
        id="FeedLabStyle"
        component={FeedDesignLab10}
        width={1080}
        height={1350}
        defaultProps={{ styleId: 1 as const }}
      />
      {/* V04 DARK TECH SHOWROOM — 2 EXEMPLOS POR ESTILO (6 IMAGENS) */}
      <Still
        id="V04Ex1AVsCarros"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'TESTE DE CUSTO · 1.000 KM',
          title: 'Elétrico vs Combustão',
          cornerBadgeTop: 'ECONOMIA',
          cornerBadgeValue: 'R$ 351',
          centerDividerLabel: 'DUELO POR 1.000 KM',
          topItem: {
            pill: '⚡ ELÉTRICO · 72% MAIS BARATO',
            name: 'BYD Dolphin Mini',
            price: 'R$ 138',
            specs: '65,5 km/l eq. cidade · 57,4 km/l estrada',
            imageFile: 'byd_dolphin_vs_vw_tera/dolphin_mini.webp',
            photoMode: 'cover' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '⛽ COMBUSTÃO · 1.0 TURBO',
            name: 'VW Tera High 200 TSI',
            price: 'R$ 489',
            specs: '12,2 km/l cidade · 128 cv · 5 lug. · 350 L',
            imageFile: 'byd_dolphin_vs_vw_tera/vw_tera.jpg',
            photoMode: 'cover' as const,
            accent: 'orange' as const,
          },
          footerCta: 'QUAL VOCÊ COLOCAVA NA GARAGEM?',
        }}
      />
      <Still
        id="V04Ex1BVsCelulares"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'vs-showroom' as const,
          eyebrow: 'COMPARAÇÃO DIRETA · FLAGSHIPS',
          title: '18 Pro Max vs S26 Ultra',
          cornerBadgeTop: 'DIFERENÇA',
          cornerBadgeValue: '-44%',
          centerDividerLabel: 'DUELO DE TOPOS DE LINHA',
          topItem: {
            pill: '🏆 CUSTO-BENEFÍCIO · NOTA 9,6/10',
            name: 'Galaxy S26 Ultra',
            price: 'R$ 6.999',
            specs: '200 MP · 8K · 3,20M AnTuTu · Tela QHD+',
            imageFile: 'iphone18_pm_vs_s26u/galaxy_s26_ultra.webp',
            photoMode: 'studio' as const,
            accent: 'green' as const,
          },
          bottomItem: {
            pill: '⚡ CHIP A20 PRO · 5.567 MAH',
            name: 'iPhone 18 Pro Max',
            price: 'R$ 12.609',
            specs: 'Recarga 60 W · 3.000 nits · Frontal 18 MP',
            imageFile: 'iphone18_pm_vs_s26u/iphone18_promax.webp',
            photoMode: 'studio' as const,
            accent: 'blue' as const,
          },
          footerCta: 'COMENTE: QUAL DOS DOIS VOCÊ LEVA?',
        }}
      />
      <Still
        id="V04Ex2AAlertaCompare"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-compare' as const,
          eyebrow: 'ALERTA DE PREÇO · CELULARES',
          headline: 'NÃO COMPRE O ERRADO!',
          alertPill: 'DIFERENÇA DE R$ 7.440',
          left: {
            pill: '🍎 APPLE A20 PRO',
            name: 'iPhone 18 Pro',
            price: 'R$ 11.639',
            imageFile: 'iphone18_pro_vs_s26/iphone18_pro.webp',
            photoMode: 'studio' as const,
            bullets: ['2,85M AnTuTu · Recarga 60 W', '8 de 14 specs · Nota 4,1/10'],
          },
          right: {
            pill: '🏆 MENOR PREÇO · -64%',
            name: 'Galaxy S26',
            price: 'R$ 4.199',
            imageFile: 'iphone18_pro_vs_s26/galaxy_s26.webp',
            photoMode: 'studio' as const,
            highlightPill: '64% MAIS BARATO · NOTA 9,2/10',
            subNote: '12 GB RAM · 50 MP 8K · 164 g',
          },
          questionBanner: '12 GB RAM E 50 MP POR 64% MENOS: QUAL VOCÊ LEVA?',
          footerCta: 'LEIA A LEGENDA ANTES DE DECIDIR',
        }}
      />
      <Still
        id="V04Ex2BAlertaSingle"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'alert-single' as const,
          eyebrow: 'DICA COMPARADOIS · ECONOMIA REAL',
          headline: 'PARE DE DAR F5 NO PREÇO!',
          alertPill: 'ATIVE O ALERTA GRÁTIS',
          productName: 'MacBook Air 13 M3',
          price: 'R$ 7.297',
          priceSub: 'EXEMPLO NO SITE · MENOR PREÇO HOJE',
          imageFile: 'tutorial_alerta_macbook/macbook_air_m3.webp',
          photoMode: 'studio' as const,
          callouts: [
            { label: '♡ 1. Clique em Favoritar no produto', tone: 'blue' as const },
            { label: '🔔 2. Defina o valor que quer pagar', tone: 'green' as const },
            { label: '📊 Veja o histórico real de preços', tone: 'blue' as const },
            { label: '💸 Meta sugerida: R$ 6.567 (-10%)', tone: 'orange' as const },
          ],
          questionBanner: 'O SITE AVISA VOCÊ QUANDO O PREÇO CAIR!',
          footerCta: 'SALVE ESTE POST E TESTE GRÁTIS',
        }}
      />
      <Still
        id="V04Ex3AProsConsCelular"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'pros-cons' as const,
          eyebrow: 'VALE A PENA EM 2026?',
          eyebrowPill: 'RESUMO SINCERO',
          productName: 'iPhone 18 Pro Max',
          price: 'R$ 12.609',
          priceLabel: 'MENOR PREÇO',
          imageFile: 'iphone18/iphone18_promax.webp',
          photoMode: 'studio' as const,
          pros: [
            'Chip A20 Pro (2,92M AnTuTu)',
            'Bateria 5.567 mAh + 60 W',
            'Tela 6,9" 120 Hz · 3.000 nits',
            '3× 48 MP + vídeo 4K 120 fps',
          ],
          cons: [
            'Preço elevado: R$ 12.609',
            '+ R$ 2.793 vs 17 Pro Max',
            'Mais pesado na mão (249 g)',
            'Base ainda em 256 GB',
          ],
          verdictTitle: 'VEREDITO: EXCELENTE, MAS CARO',
          verdictSub: 'Crie alerta de preço abaixo de R$ 11.348',
          footerCta: 'SALVE ESTE POST PARA NÃO ESQUECER',
        }}
      />
      <Still
        id="V04Ex3BProsConsNotebook"
        component={FeedV04System}
        width={1080}
        height={1350}
        defaultProps={{
          variant: 'pros-cons' as const,
          eyebrow: 'ANÁLISE RÁPIDA · NOTEBOOK',
          eyebrowPill: 'PRÓS E CONTRAS',
          productName: 'Dell Inspiron 15',
          price: 'R$ 5.299',
          priceLabel: 'MENOR PREÇO',
          imageFile: 'notebook_lenovo_vs_dell/dell_inspiron_15.webp',
          photoMode: 'studio' as const,
          pros: [
            'Core i5-1335U (10 núcleos)',
            '16 GB RAM de fábrica',
            'SSD rápido de 512 GB',
            'Tela 15,6" FHD + Wi-Fi 6',
          ],
          cons: [
            '26% mais caro que o IdeaPad',
            'R$ 1.400 acima do rival',
            'Bateria de 8 h (vs 9 h Lenovo)',
            'Painel WVA (não IPS)',
          ],
          verdictTitle: 'VEREDITO: IDEAL PARA MULTITAREFA',
          verdictSub: 'Vale se você precisa de 16 GB RAM e 512 GB SSD',
          footerCta: 'SALVE ANTES DE COMPRAR SEU NOTEBOOK',
        }}
      />
    </>
  );
};
