import './globals.css'

export const metadata = {
  title: 'Minhas Ideias',
  description: 'Organizador de ideias moderno e intuitivo. Capture, organize e realize suas ideias de forma simples.',
  keywords: 'ideias, organizador, produtividade, notas, offline',
  authors: [{ name: 'Minhas Ideias' }],
  themeColor: '#8b5cf6',
  manifest: '/manifest.json',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Minhas Ideias',
  },
  icons: {
    icon: '/icon-192x192.png',
    apple: '/icon-192x192.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="theme-color" content="#8b5cf6" />
      </head>
      <body className="bg-gradient-to-br from-primary-800 to-primary-900 min-h-screen">
        {children}
      </body>
    </html>
  )
}
