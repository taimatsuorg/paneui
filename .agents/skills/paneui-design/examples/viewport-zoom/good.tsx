import type { Viewport } from "next"

// Zoom stays on; the theme stylesheet raises text fields to 16px on iOS so focusing never auto-zooms.
export const viewport: Viewport = { width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
