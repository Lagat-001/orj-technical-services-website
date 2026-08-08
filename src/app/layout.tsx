import type { Metadata, Viewport } from "next";
import { Montserrat, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const kufi = Noto_Kufi_Arabic({
  variable: "--font-kufi",
  subsets: ["arabic"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://orjtechnicalservices.com"),
  title:
    "ORJ Technical Services L.L.C. — Electrical, Plumbing, AC & Equipment Installation in Dubai",
  description:
    "Licensed Dubai technical services company. Electrical, plumbing, air conditioning, smart home, CCTV, fit-out and specialist equipment installation. We answer in under one hour, 24/7.",
  keywords:
    "electrical contractor Dubai, plumbing Dubai, AC installation Dubai, home automation Dubai, CCTV installation Dubai, equipment installation Dubai, gypsum ceiling Dubai, ORJ Technical Services",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#155536",
  // Lets the safe-area insets resolve on notched iPhones.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${kufi.variable} antialiased`}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <TopBar />
        <div className="sticky-wrap">
          <Navbar />
        </div>
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
