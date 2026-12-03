import './globals.css'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-inter' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono' })

const themeBoot = `(function () {
  var stored = localStorage.getItem('theme');
  var pref = stored === 'light' || stored === 'dark' ? stored : 'system';
  var dark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  document.documentElement.dataset.themePref = pref;
})();`

export const metadata: Metadata = {
  title: 'Unscode — Desenvolvimento de software',
  description:
    'Aplicações web, APIs, integrações, dados e cloud. Arquitetura clara, código legível e entregas frequentes — do protótipo à produção.',
  category: 'Software development',
  authors: {
    name: 'Unscode',
    url: 'https://unscode.com',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#141118',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br" className={`${inter.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
