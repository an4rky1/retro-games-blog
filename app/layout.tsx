import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "My Blog",
  description: "A blog platform built with Next.js",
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
