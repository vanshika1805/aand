import { Bricolage_Grotesque, Fraunces, JetBrains_Mono } from 'next/font/google';

/**
 * Brand typefaces for the sample sites and apps on the web and app development pages (D-064).
 * Each sample gets its own type so they read as four different businesses, not one template.
 * Not preloaded: the files load only on the pages that render the samples.
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
  preload: false,
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
  preload: false,
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jbmono',
  display: 'swap',
  preload: false,
});

export const showcaseFonts = `${fraunces.variable} ${bricolage.variable} ${mono.variable}`;
