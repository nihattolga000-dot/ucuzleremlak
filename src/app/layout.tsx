import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Üçüzler Emlak Lüks Gayrimenkul",
    default: "Üçüzler Emlak | Türkiye'nin Lüks Gayrimenkul Platformu",
  },
  description: "Türkiye'nin en seçkin gayrimenkul, yalı, villa ve ticari mülk portföyü. Güvenilir ve premium emlak danışmanlığı hizmetleri.",
  keywords: ["emlak", "lüks emlak", "gayrimenkul", "villa", "yalı", "boğaz manzaralı", "istanbul", "satılık", "kiralık"],
  authors: [{ name: "Üçüzler Emlak" }],
  openGraph: {
    title: "Üçüzler Emlak | Lüks Gayrimenkul Platformu",
    description: "Türkiye'nin en seçkin gayrimenkul portföyü.",
    url: "https://ucuzleremlak.com",
    siteName: "Üçüzler Emlak",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Üçüzler Emlak Lüks Villa",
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
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
