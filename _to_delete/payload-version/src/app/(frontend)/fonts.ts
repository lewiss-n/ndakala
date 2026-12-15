import localFont from 'next/font/local'

export const dmSerif = localFont({
  src: [
    { path: '../../fonts/DMSerifDisplay-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../fonts/DMSerifDisplay-Italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-dm-serif',
  display: 'swap',
})

export const schibsted = localFont({
  src: [
    { path: '../../fonts/SchibstedGrotesk-Variable.woff2', weight: '400 900', style: 'normal' },
    { path: '../../fonts/SchibstedGrotesk-Italic-Variable.woff2', weight: '400 900', style: 'italic' },
  ],
  variable: '--font-schibsted',
  display: 'swap',
})
