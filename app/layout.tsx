import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Plan de Contenu - Écran Étiquetage Digital',
  description: 'Stratégie de contenu social media pour écrans d\'étiquetage digital',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
