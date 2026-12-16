import type { Metadata } from "next";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: {
    template: "%s | Üçüzler Emlak Lüks Gayrimenkul",
    default: "Üçüzler Emlak | Kayseri'nin Lider Gayrimenkul Platformu",
  },
  description: "Kayseri'nin en seçkin gayrimenkul, lüks konut, villa, arsa ve ticari mülk portföyü. Üçüzler Emlak güvencesiyle şeffaf ve profesyonel gayrimenkul danışmanlığı.",
  keywords: [
    "kayseri emlak",
    "kayseri satılık daire",
    "melikgazi satılık daire",
    "talas kiralık daire",
    "kocasinan emlak",
    "kayseri lüks konut",
    "üçüzler emlak",
    "kayseri villa",
    "kayseri satılık arsa",
    "bina yönetimi kayseri",
    "kayseri gayrimenkul danışmanı"
  ],
  authors: [{ name: "Üçüzler Emlak" }],
  openGraph: {
    title: "Üçüzler Emlak | Kayseri Gayrimenkul & Bina Yönetimi",
    description: "Kayseri genelinde satılık daire, lüks villa, ticari gayrimenkul ve bina yönetimi hizmetleri.",
    url: "https://ucuzleremlak.com",
    siteName: "Üçüzler Emlak",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Üçüzler Emlak Kayseri",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/leaflet/leaflet.css" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <CookieBanner />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
