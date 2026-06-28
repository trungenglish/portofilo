import { Metadata } from "next";
import { Inter, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import FloatingNav from "@/components/global/FloatingNav";
import LeftRail from "@/components/global/LeftRail";
import RightRail from "@/components/global/RightRail";
import FloatingLines from "./_components/backgrounds/FloatingLines";
import ScrollProgress from "@/components/global/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Minh Trung - Fullstack Developer",
  description: "Minh Trung - Fullstack Developer",
  authors: [{ name: "Minh Trung" }],
  openGraph: {
    title: "Minh Trung - Fullstack Developer",
    description: "Minh Trung - Fullstack Developer",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
  },
  // twitter: {
  //   card: "summary",
  //   site: "@Lovable",
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${cormorant.variable} ${jetbrains.variable}`}>
      <body>
        <Providers>
          <ScrollProgress />
          <FloatingLines
            linesGradient={['#00112c', '#0f172a', '#050505']}
            bendStrength={-2}
            topWavePosition={{ x: 0, y: 0, rotate: 0 }}
            middleWavePosition={{ x: 0, y: 0, rotate: 0 }}
            bottomWavePosition={{ x: 0, y: 0, rotate: 0 }}
            interactive={true}
            parallax={true}
          />

          <FloatingNav />
          <LeftRail />
          <RightRail />
          {children}
        </Providers>
      </body>
    </html>
  );
}