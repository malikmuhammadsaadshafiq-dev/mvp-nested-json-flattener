import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nested JSON Flattener',
  description: 'Transform complex nested API responses into flat CSV files instantly',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}