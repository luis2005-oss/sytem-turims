import "./globals.css";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import { SITE_URL } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Turismo Celendín",
    template: "%s | Turismo Celendín",
  },
  description:
    "Descubre la historia, cultura, gastronomía y lugares turísticos de Celendín.",
  keywords: [
    "turismo en Celendín",
    "visitar Celendín",
    "turismo en Cajamarca",
    "cultura de Celendín",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Turismo Celendín",
    images: [
      {
        url: "/fondocelendin.jpg",
        width: 1200,
        height: 630,
        alt: "Paisaje de Celendín, Cajamarca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/fondocelendin.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
