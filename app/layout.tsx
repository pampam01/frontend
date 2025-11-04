import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BatikScan - Deteksi Batik AI',
  description: 'Aplikasi deteksi motif batik menggunakan AI, sejarah, dan link pembelian',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="bg-linear-to-br from-amber-50 via-orange-50 to-red-50">
        {children}
      </body>
    </html>
  )
}
