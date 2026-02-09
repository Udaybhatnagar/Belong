import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Belong - See Where You Actually Belong To',
  description: 'Discover your unique place on Earth based on your birthday. Generate coordinates, explore interactive maps, and share your belonging with the world.',
  generator: 'v0.app',
  keywords: ['belong', 'discovery', 'place', 'birthday', 'coordinates', 'map'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
