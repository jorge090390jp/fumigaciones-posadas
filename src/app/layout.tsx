import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Onest } from "next/font/google";
import { config } from "@/lib/config";
import "./globals.css";

const shoulders = Big_Shoulders({
  variable: "--font-shoulders",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  fallback: ["Arial Narrow", "sans-serif"],
  adjustFontFallback: false,
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
});

const title = "Fumigaciones en Monterrey con inspección | Posadas";
const description = "Control de plagas para casas, negocios, industria y transporte de carga en Monterrey y área metropolitana. Inspección y garantía por escrito.";

const ogImage = {
  url: "/images/og-image.png",
  width: 1672, height: 941,
  alt: "Posadas Fumigaciones: control profesional de plagas para hogares, comercios e industrias"
};

export const metadata: Metadata = {
  metadataBase: new URL(config.url),
  title,
  description,
  applicationName: config.name,
  keywords: ["fumigación Monterrey", "control de plagas Monterrey", "fumigadora Monterrey", "fumigación de cucarachas", "control de termitas", "control de roedores", "fumigación para restaurantes", "fumigación industrial", "Fumigaciones Posadas"],
  category: "Control de plagas",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: config.name,
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#142646",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${shoulders.variable} ${onest.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
