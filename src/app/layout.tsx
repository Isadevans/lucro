import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Script from 'next/script'
import "./globals.css"
import { QueryClientProvider } from "@/providers/query-client-provider"


export const metadata: Metadata = {
  title: "Rifa Solidária - Salve a Julinha",
  description: "Ajude a salvar a Julinha participando das rifas",
  generator: "v0.app",
}
import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="pt-BR" className="dark">
    <head>
      <Script id="utmify-pixel" strategy="afterInteractive">
        {`
            window.pixelId = "68e2f6e33046afd61f9856ec";
            var a = document.createElement("script");
            a.setAttribute("async", "");
            a.setAttribute("defer", "");
            a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
            document.head.appendChild(a);
          `}
      </Script>
      <Script
        id="utmify-utms"
        src="https://cdn.utmify.com.br/scripts/utms/latest.js"
        data-utmify-prevent-xcod-sck
        data-utmify-prevent-subids
        strategy="afterInteractive"
      />
    </head>
    <body className={`font-sans ${inter.className} `}>
    <QueryClientProvider>
      <Suspense fallback={null}>{children}</Suspense>
    </QueryClientProvider>
    <Analytics />
    </body>
    </html>
  )
}
