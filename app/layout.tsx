import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Conviene Forfettario o Ordinario? Simulatore 2026 | BurZero",
  description:
    "Scopri quanto risparmi con il Regime Forfettario vs Ordinario. Simulazione reale con i tuoi numeri, report PDF gratuito. Evita la trappola degli €85k.",
  keywords:
    "conviene forfettario o ordinario, regime forfettario simulatore, calcolo tasse partita iva, forfettario vs ordinario, limite 85k forfettario, regime forfettario 2026, calcolo netto partita iva, simulatore fiscale freelance, commercialista online",
  authors: [{ name: "BurZero" }],
  creator: "BurZero",
  publisher: "BurZero",
  metadataBase: new URL("https://burzero.alemstudio.it"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Conviene Forfettario o Ordinario? Simulatore 2026 | BurZero",
    description:
      "Scopri quanto risparmi con il Regime Forfettario vs Ordinario. Simulazione reale con i tuoi numeri, report PDF gratuito.",
    url: "https://burzero.alemstudio.it",
    siteName: "BurZero",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BurZero - Simulatore Regime Forfettario",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Conviene Forfettario o Ordinario? Simulatore 2026 | BurZero",
    description:
      "Scopri quanto risparmi con il Regime Forfettario vs Ordinario. Simulazione reale con i tuoi numeri.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      {
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/android-chrome-512x512.png"],
  },
  verification: {
    google: "AerZfH_YyZNanrrF6a9Z_lFkzGZxr7mYxTQ0FQ5GHak",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-9SZBH3PPKS`}
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9SZBH3PPKS');
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js');});}`,
          }}
        />
      </head>
      <body className="overflow-x-hidden">
        <Navigation />
        <PageTransition>
          <div className="min-h-screen">{children}</div>
        </PageTransition>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
