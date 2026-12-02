import { Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google'

export const trimityDisplayFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-t-display',
  display: 'swap',
})

export const trimitySansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-t-sans',
  display: 'swap',
})
