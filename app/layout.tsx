import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { wedding } from "@/lib/wedding";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--ff-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--ff-sans",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--ff-script",
  display: "swap",
});

const arabic = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--ff-arabic",
  display: "swap",
});

// Utamakan domain produksi (stabil) agar pratinjau tautan WhatsApp/OG
// menunjuk ke alamat yang benar, bukan hostname deployment sementara.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: `The Wedding of Mirza & Ira — ${wedding.dateLabel}`,
  description:
    `Undangan pernikahan Muhammad Mirza Fahlefi & Ira Rahmawati. ${wedding.dateLabel} di Jakarta. Dengan penuh sukacita, kami mengundang Anda untuk hadir dan memberikan doa restu.`,
  keywords: [
    "undangan pernikahan",
    "undangan digital",
    "Mirza",
    "Ira",
    "Jakarta",
    "wedding invitation",
  ],
  authors: [{ name: "Muhammad Mirza Fahlefi" }],
  openGraph: {
    title: "The Wedding of Mirza & Ira",
    description: `${wedding.dateLabel} — Jakarta. Kami menantikan doa dan kehadiran Anda.`,
    url: "/",
    siteName: "The Wedding of Mirza & Ira",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Undangan Pernikahan Mirza & Ira",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wedding of Mirza & Ira",
    description: `${wedding.dateLabel} — Jakarta.`,
    images: ["/opengraph-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2D4739",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${serif.variable} ${sans.variable} ${script.variable} ${arabic.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="bg-botanical-pattern text-sage-deep selection:bg-gold-champagne/25 selection:text-sage-deep"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
