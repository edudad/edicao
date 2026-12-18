import themeJson from '../../brand/theme.json';

export const THEME = themeJson;
export const LIGHT = themeJson.colors.light;
export const DARK = themeJson.colors.dark;
export const RADIUS = themeJson.layout.radius;

export interface SpecRow {
  label: string;
  valueA: string;
  valueB: string;
  winner: 'A' | 'B' | 'tie';
}

export interface ComparisonProps {
  category: string;
  eyebrow: string;
  productA: string;
  productB: string;
  initialA?: string;
  initialB?: string;
  imageA?: string;
  imageB?: string;
  subtitle: string;
  specs: SpecRow[];
  verdictTitle: string;
  verdictText: string;
  ctaUrl: string;
  audioSrc?: string;
}

export const DEFAULT_COMPARISON_PROPS: ComparisonProps = {
  category: 'Celulares',
  eyebrow: 'COMPARAÇÕES EM ALTA',
  productA: 'Apple iPhone 17',
  productB: 'Apple iPhone 17 Pro Max',
  initialA: '17',
  initialB: 'PM',
  subtitle: 'Compare especificações técnicas e veja qual leva vantagem em cada detalhe.',
  specs: [
    { label: 'Tela', valueA: '6.3" OLED 120Hz', valueB: '6.9" OLED 120Hz', winner: 'B' },
    { label: 'Câmera Principal', valueA: '48 MP Dual', valueB: '48 MP Pro + Zoom 5x', winner: 'B' },
    { label: 'Bateria', valueA: 'Até 22h vídeo', valueB: 'Até 33h vídeo', winner: 'B' },
    { label: 'Custo-Benefício', valueA: 'Mais acessível', valueB: 'Premium', winner: 'A' },
  ],
  verdictTitle: 'Qual escolher?',
  verdictText: 'Escolha o iPhone 17 pelo custo-benefício e leveza; vá de Pro Max se busca bateria máxima e zoom óptico.',
  ctaUrl: 'comparadois.com.br',
};
