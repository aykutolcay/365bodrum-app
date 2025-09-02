
import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";
import SecurityHeader from "@/components/SecurityHeader";

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pacifico',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "365bodrum - Bodrum Rehberi | QR Kod ile İndirim Kazan",
    template: "%s | 365bodrum"
  },
  description: "Bodrum'un en kapsamlı dijital rehberi. Restoranlar, oteller, aktiviteler ve daha fazlası. QR kod tarayarak özel indirimler kazanın. 365 gün Bodrum keşfet!",
  keywords: ["bodrum", "bodrum rehberi", "bodrum restoranları", "bodrum otelleri", "bodrum aktiviteleri", "qr kod", "indirim", "bodrum turizm", "bodrum gezi", "bodrum tatil"],
  authors: [{ name: "365bodrum Team" }],
  creator: "365bodrum",
  publisher: "365bodrum",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://365bodrum.com'),
  alternates: {
    canonical: '/',
    languages: {
      'tr': '/',
      'en': '/en',
      'de': '/de',
      'ru': '/ru',
      'fr': '/fr',
      'es': '/es',
      'ar': '/ar'
    }
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://365bodrum.com',
    title: '365bodrum - Bodrum Rehberi | QR Kod ile İndirim Kazan',
    description: 'Bodrum\'un en kapsamlı dijital rehberi. QR kod tarayarak özel indirimler kazanın!',
    siteName: '365bodrum',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '365bodrum - Bodrum Dijital Rehberi',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '365bodrum - Bodrum Rehberi',
    description: 'Bodrum\'u 365 gün keşfet! QR kod ile indirim kazan.',
    images: ['/twitter-image.jpg'],
    creator: '@365bodrum',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/manifest.json",
  themeColor: "#2563eb",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "365bodrum",
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#2563eb' },
    ],
  },
  category: 'travel',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#2563eb',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning={true}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="365bodrum" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="canonical" href="https://365bodrum.com" />
        <meta name="google-site-verification" content="your-google-verification-code" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "365bodrum",
              "description": "Bodrum'un en kapsamlı dijital rehberi",
              "url": "https://365bodrum.com",
              "logo": "https://365bodrum.com/logo.png",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Bodrum",
                "addressRegion": "Muğla",
                "addressCountry": "TR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "37.0348",
                "longitude": "27.4305"
              },
              "sameAs": [
                "https://www.instagram.com/365bodrum",
                "https://www.facebook.com/365bodrum",
                "https://twitter.com/365bodrum"
              ],
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://365bodrum.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        <SecurityHeader />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
