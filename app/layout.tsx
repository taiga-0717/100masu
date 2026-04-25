import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '100マス計算',
  description: '足し算・かけ算の100マス計算を自動生成・印刷できるアプリ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
