// =============================================
// app/layout.tsx
// This is the ROOT LAYOUT - it wraps ALL pages.
// Think of it like a picture frame that every 
// page sits inside. You only write this ONCE.
// =============================================

import type { Metadata } from 'next'
import './globals.css'

// This sets the browser tab title and description
export const metadata: Metadata = {
  title: 'Pinterest',
  description: 'Discover recipes, home ideas, style inspiration and more.',
}

export default function RootLayout({
  children,        // ← "children" means whatever page is currently open
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Font: DM Sans */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}  {/* ← your pages load here */}
      </body>
    </html>
  )
}