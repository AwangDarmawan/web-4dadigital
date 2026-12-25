
import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";

import Navbar from "./Layout/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

// ========================================
// VIEWPORT
// ========================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050014",
};

// ========================================
// SEO METADATA
// ========================================

export const metadata: Metadata = {
  metadataBase: new URL("https://4dadigital.web.id"),

  title: {
    default: "Undangan Digital Pernikahan & Khitanan | 4DA Digital",
    template: "%s | 4DA Digital",
  },

  description:
    "Buat undangan digital pernikahan dan khitanan dengan desain elegan, modern, responsif, animasi menarik, dan bebas request desain mulai Rp50.000.",

  applicationName: "4DA Digital",
  icons: {
  icon: "/favicon.webp",
  shortcut: "/favicon.webp",
  apple: "/favicon.webp",
},

  keywords: [
    "undangan digital",
    "undangan digital pernikahan",
    "undangan digital khitanan",
    "jasa undangan digital",
    "undangan digital murah",
    "undangan digital pernikahan dan khitanan",
    "4DA Digital",
  ],

  authors: [
    {
      name: "4DA Digital",
    },
  ],

  creator: "4DA Digital",

  publisher: "4DA Digital",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "4DA Digital",
    title: "Undangan Digital Pernikahan & Khitanan | 4DA Digital",
    description:
      "Undangan digital elegan, modern, responsif, dan bebas request desain sesuai keinginan.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "4DA Digital - Undangan Digital",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Undangan Digital | 4DA Digital",
    description:
      "Buat undangan digital pernikahan dan khitanan dengan desain elegan dan modern.",
    images: ["/opengraph-image.png"],
  },

  category: "business",
};

// ========================================
// JSON-LD STRUCTURED DATA
// ========================================

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://4dadigital.web.id/#organization",
      name: "4DA Digital",
      url: "https://4dadigital.web.id",
      description:
        "Penyedia jasa pembuatan undangan digital pernikahan dan khitanan.",
    },
    {
      "@type": "WebSite",
      "@id": "https://4dadigital.web.id/#website",
      url: "https://4dadigital.web.id",
      name: "4DA Digital",
      inLanguage: "id-ID",
      publisher: {
        "@id": "https://4dadigital.web.id/#organization",
      },
    },
  ],
};

// ========================================
// ROOT LAYOUT
// ========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-space">

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <Navbar />

        {children}

      </body>
    </html>
  );
}
