import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ingridmunoz.com"),

  title: {
    default: "Psicóloga Ingrid Muñoz Suárez",
    template: "%s | Psicóloga Ingrid Muñoz Suárez",
  },

  description:
    "Psicóloga especializada en bienestar organizacional, riesgo psicosocial, salud mental y acompañamiento psicológico para personas y empresas.",

  keywords: [
    "psicóloga",
    "psicóloga organizacional",
    "psicóloga clínica",
    "riesgo psicosocial",
    "bienestar laboral",
    "salud mental",
    "psicología empresarial",
    "SG SST",
    "psicóloga Colombia",
    "consulta psicológica",
  ],

  authors: [
    {
      name: "Ingrid Muñoz Suárez",
      url: "https://www.ingridmunoz.com",
    },
  ],

  creator: "Novatech Digital",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon_3.ico",
  },

  // AQUÍ VA OPEN GRAPH
  openGraph: {
    title: "Psicóloga Ingrid Muñoz Suárez",

    description:
      "Bienestar psicológico para personas y organizaciones.",

    url: "https://www.ingridmunoz.com",

    siteName: "Psicóloga Ingrid Muñoz Suárez",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Psicóloga Ingrid Muñoz Suárez",
      },
    ],

    locale: "es_CO",

    type: "website",
  },

  // AQUÍ VAN LAS TWITTER CARDS
  twitter: {
    card: "summary_large_image",

    title: "Psicóloga Ingrid Muñoz Suárez",

    description:
      "Psicología organizacional y clínica para personas y empresas.",

    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}