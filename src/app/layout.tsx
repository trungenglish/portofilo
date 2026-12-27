import { Metadata } from "next";
import { Inter, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import FloatingNav from "@/components/global/FloatingNav";
import LeftRail from "@/components/global/LeftRail";
import RightRail from "@/components/global/RightRail";
import ScrollProgress from "@/components/global/ScrollProgress";
import LiquidEther from "@/components/backgrounds/LiquidEther";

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
          <LiquidEther
            style={{ opacity: 0.82 }}
            colors={["#31594d", "#77ad98", "#a2bfaa"]}
            resolution={0.45}
            autoSpeed={0.5}
            autoIntensity={1.8}
            mouseForce={12}
          />
          <div className="relative z-10">
            <FloatingNav />
            <LeftRail />
            <RightRail />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
