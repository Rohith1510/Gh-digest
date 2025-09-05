import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GitHub Digest API - Backend',
  description: 'Backend service for GitHub activity notifications',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
