/**
 * Fontes do site, carregadas com next/font.
 *
 * O next/font baixa as fontes no build e serve do seu próprio domínio
 * (sem requisição ao Google no navegador e sem "pulo" de layout).
 *
 * PROVISÓRIO: Inter e JetBrains Mono são placeholders.
 * Para trocar, mude o import e a chamada abaixo (ex.: `import { Manrope } from "next/font/google"`).
 * Os nomes das variáveis CSS (--font-sans-family / --font-mono-family) devem continuar iguais,
 * porque o src/styles/theme.css depende deles.
 */
import { Inter, JetBrains_Mono } from "next/font/google";

// Sans: títulos e texto corrido
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

// Mono: detalhes (menu, botões, subtítulos)
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-family",
  display: "swap",
});
