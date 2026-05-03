import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Cost Per Conversion — Track AI Prompt ROI by Business Outcome',
  description: 'Connect AI prompt usage to actual business conversions. Calculate true prompt ROI with real-time dashboards for growth teams and AI product managers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51f3e49a-b6d6-44f9-bfb5-52bed75741fe"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
