import localFont from 'next/font/local'

/** Brand typefaces (Brand Guidelines 2026): Poppins for headlines and labels, DM Sans for body text. */
export const poppins = localFont({
  src: [
    { path: '../../fonts/Poppins-300.woff2', weight: '300', style: 'normal' },
    { path: '../../fonts/Poppins-400.woff2', weight: '400', style: 'normal' },
    { path: '../../fonts/Poppins-500.woff2', weight: '500', style: 'normal' },
    { path: '../../fonts/Poppins-600.woff2', weight: '600', style: 'normal' },
    { path: '../../fonts/Poppins-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
})

export const dmSans = localFont({
  src: [
    { path: '../../fonts/DMSans-Variable.woff2', weight: '100 1000', style: 'normal' },
    { path: '../../fonts/DMSans-Italic-Variable.woff2', weight: '100 1000', style: 'italic' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
})
