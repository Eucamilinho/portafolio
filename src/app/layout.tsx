import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#181818",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio personal enfocado en diseño minimalista y desarrollo de alta precisión.",
  keywords: [
    "portfolio",
    "portafolio",
    "developer",
    "designer",
    "react",
    "nextjs",
    "minimalist",
  ],
  authors: [{ name: "Portfolio" }],
  creator: "Portfolio",
  metadataBase: new URL("https://portfolio.local"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Portfolio",
    description:
      "Portfolio personal enfocado en diseño minimalista y desarrollo de alta precisión.",
    url: "/",
    siteName: "Portfolio",
    images: [
      {
        url: "/avatars/avatar-1.svg",
        width: 800,
        height: 1000,
        alt: "Portfolio Avatar",
      },
    ],
    locale: "es_ES",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio",
    description:
      "Portfolio personal enfocado en diseño minimalista y desarrollo de alta precisión.",
    images: ["/avatars/avatar-1.svg"],
  },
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Portfolio",
  image: "https://portfolio.local/avatars/avatar-1.svg",
  description:
    "Portfolio personal enfocado en diseño minimalista y desarrollo de alta precisión.",
  url: "https://portfolio.local",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} dark h-full`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('portfolio-theme');
                if (stored === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                } else {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                }
              } catch (e) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-[var(--bg-surface)] selection:text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}

