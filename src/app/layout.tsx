import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Ballet } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ballet = Ballet({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ballet",
  display: "swap",
});

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#000000' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://maskenball.eu"),
  title: "Maskenball im Palais Dresden 2027 | Luft & Liebe",
  description: "Erlebe den Maskenball im Palais im Großen Garten Dresden am 1. Mai 2027. Eine außergewöhnliche Nacht voller Eleganz, Musik und Mysterium.",
  openGraph: {
    title: "Maskenball im Palais Dresden 2027",
    description: "Eine außergewöhnliche Nacht voller Eleganz, Musik und Mysterium.",
    url: "https://maskenball.eu",
    siteName: "Maskenball im Palais",
    images: [
      {
        url: "/images/maskenball/01-palais-echtes-drohnenfoto.png",
        width: 1200,
        height: 630,
        alt: "Palais im Großen Garten Dresden",
      },
    ],
    locale: "de_DE",
    type: "website",
  },
};

import AudioPlayer from "@/components/ui/AudioPlayer";
import FloatingButton from "@/components/ui/FloatingButton";
import TicketModal from "@/components/ui/TicketModal";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${inter.variable} ${ballet.variable} scroll-smooth`}>
      <body className="bg-black text-ivory min-h-screen flex flex-col antialiased selection:bg-gold selection:text-black">
        {children}
        <AnalyticsTracker />
        <AudioPlayer />
        <TicketModal />
        <FloatingButton />
        {/* Force Safari bottom bar tint to black */}
        <div className="fixed bottom-0 left-0 w-full h-1 bg-black z-[9999] pointer-events-none" aria-hidden="true" />
      </body>
    </html>
  );
}
