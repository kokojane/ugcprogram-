import type { Metadata } from "next";
import { Syne, Inter, Space_Mono, Bebas_Neue, Playfair_Display, Bodoni_Moda, Old_Standard_TT } from "next/font/google";
import "./globals.css";

// Syne — bold, editorial, Gen Z fashion feel
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Inter — clean, sharp, no-nonsense body text
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const oldStandard = Old_Standard_TT({
  variable: "--font-old-standard",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ditto Creator Program — Summer 2026",
  description:
    "Get paid to make content about the dating app that actually works. 3 spots. Applications close May 26.",
  openGraph: {
    title: "Ditto Creator Program — Summer 2026",
    description: "Get paid to go on real dates and film it. $31,500 max. 3 spots. Deadline May 26.",
    images: [{ url: "/api/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ditto Creator Program — Summer 2026",
    description: "Get paid to go on real dates and film it. $31,500 max. 3 spots. Deadline May 26.",
    images: ["/api/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${spaceMono.variable} ${bebasNeue.variable} ${playfair.variable} ${bodoni.variable} ${oldStandard.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
