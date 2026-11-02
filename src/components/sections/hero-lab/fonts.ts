import {
  Bangers,
  Bodoni_Moda,
  Bricolage_Grotesque,
  Cabin_Sketch,
  Comic_Neue,
  Fredoka,
  JetBrains_Mono,
  Neonderthaw,
  Pixelify_Sans,
  Press_Start_2P,
  Rozha_One,
  Special_Elite,
  Tilt_Neon,
  Yellowtail,
} from 'next/font/google';

/**
 * Display faces for the themed hero options 14–33 (lab only). None is preloaded: each file
 * downloads only when its option is on screen. Delete with the lab.
 */
export const pixel = Press_Start_2P({ subsets: ['latin'], weight: '400', variable: '--font-pixel', display: 'swap', preload: false });
export const pixelSans = Pixelify_Sans({ subsets: ['latin'], variable: '--font-pixel-sans', display: 'swap', preload: false });
export const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-lab-mono', display: 'swap', preload: false });
export const bricolage = Bricolage_Grotesque({ subsets: ['latin'], axes: ['wdth', 'opsz'], variable: '--font-lab-bric', display: 'swap', preload: false });
export const bodoni = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-bodoni', display: 'swap', preload: false });
export const rozha = Rozha_One({ subsets: ['latin', 'devanagari'], weight: '400', variable: '--font-rozha', display: 'swap', preload: false });
export const fredoka = Fredoka({ subsets: ['latin'], axes: ['wdth'], variable: '--font-fredoka', display: 'swap', preload: false });
export const tiltNeon = Tilt_Neon({ subsets: ['latin'], variable: '--font-neon', display: 'swap', preload: false });
export const neonScript = Neonderthaw({ subsets: ['latin'], weight: '400', variable: '--font-neon-script', display: 'swap', preload: false });
export const yellowtail = Yellowtail({ subsets: ['latin'], weight: '400', variable: '--font-yellowtail', display: 'swap', preload: false });
export const bangers = Bangers({ subsets: ['latin'], weight: '400', variable: '--font-bangers', display: 'swap', preload: false });
export const comicNeue = Comic_Neue({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-comic', display: 'swap', preload: false });
export const cabinSketch = Cabin_Sketch({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-sketch', display: 'swap', preload: false });
export const specialElite = Special_Elite({ subsets: ['latin'], weight: '400', variable: '--font-typewriter', display: 'swap', preload: false });
