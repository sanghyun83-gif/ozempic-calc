import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE } from "./site-config";

const GA_MEASUREMENT_ID = "G-CLQYC4HRE3";
const ADSENSE_ID = "ca-pub-6678501910155801";
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${SITE.name} | Free ${SITE.year} Ozempic Settlement Calculator`,
  description: SITE.description,
  keywords: ["ozempic lawsuit calculator", "ozempic settlement", "gastroparesis lawsuit", "semaglutide lawsuit", "wegovy lawsuit", "ozempic side effects lawsuit", "GLP-1 mass tort"],
  verification: { google: "qlPMVO_Hb-be3_hFHNT9SBbsHO-b_wCOfWfLmTb4EQc" },
  openGraph: { title: `Free Ozempic Lawsuit Calculator ${SITE.year}`, description: "Calculate Ozempic lawsuit settlement for gastroparesis and vision loss.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}</Script>
        <Script src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`} crossOrigin="anonymous" strategy="afterInteractive" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
