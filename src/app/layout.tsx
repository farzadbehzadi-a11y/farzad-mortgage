import type { Metadata } from "next";
import { Roboto_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Farzad Behzadi | Personal Mortgage Corporation — BC & Alberta",
  description:
    "Independent mortgage broker serving British Columbia and Alberta. Expert advice, access to 50+ lenders, 5.0 Google reviews. Book a free consultation today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${robotoCondensed.variable} ${sourceSans3.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
