import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Feedback Generator — AI-Powered Coding Interview Analysis',
  description: 'Generate structured, detailed feedback reports for coding interviews. Analyze code quality, communication, and problem-solving with AI.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6bb72a99-f64f-42a3-aece-d806c20626f1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
