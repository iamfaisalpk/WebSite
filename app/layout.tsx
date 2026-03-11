import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

const poppins = localFont({
  src: [
    {
      path: "./fonts/poppins-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/poppins-500.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/poppins-600.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/poppins-700.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "./fonts/inter-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/inter-500.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://proforma-clone.example"),
  title: {
    default: "ProForma | Elevate your living",
    template: "%s | ProForma",
  },
  description:
    "ProForma offers comprehensive solutions in architectural design, interior design, and space planning. Discover our projects, team, testimonials, and curated design insights.",
  applicationName: "ProForma",
  openGraph: {
    title: "ProForma | Elevate your living",
    description:
      "Premium interior and architectural design presentation with projects, services, testimonials, and editorial insights.",
    type: "website",
    images: [
      {
        url: "/images/home-preview.png",
        width: 1200,
        height: 630,
        alt: "ProForma homepage preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProForma | Elevate your living",
    description:
      "Premium interior and architectural design presentation with projects, services, testimonials, and editorial insights.",
    images: ["/images/home-preview.png"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
