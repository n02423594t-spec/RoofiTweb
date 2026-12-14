import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { MotionProvider } from "@components/motion";
import { MobileBottomActionBar } from "@components/site/MobileBottomActionBar";
import { PublicFooter } from "@components/site/PublicFooter";
import { PublicHeader } from "@components/site/PublicHeader";
import { RoofiTChatbot } from "@components/site/RoofiTChatbot";
import { RoofiTPageLoader } from "@components/site/RoofiTPageLoader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-interface",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["600", "700", "900"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d1626",
};

export const metadata: Metadata = {
  title: "RoofiT Chromadek Factory | Shasha dzeMarata — Harare, Zimbabwe",
  description:
    "RoofiT Chromadek Factory (Elegant Roof Suppliers) at 7 Charter Rd, Harare. Direct factory supplier of IBR, Q-Tile, S-Tile, Frosted Stone-Coated & Galvanized roofing sheets, ridges, gutters, Alucushion, and nails with a 10-year paint warranty.",
  icons: {
    icon: [{ url: "/images/roofit/favicon.png", type: "image/png" }],
    apple: [{ url: "/images/roofit/favicon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <MotionProvider>
          <RoofiTPageLoader />
          <PublicHeader />
          <main id="main-content">{children}</main>
          <PublicFooter />
          <MobileBottomActionBar />
          <RoofiTChatbot />
        </MotionProvider>
      </body>
    </html>
  );
}
