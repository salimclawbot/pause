import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import Script from "next/script";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Pause - Break the Scroll | The Doomscroll Disruptor",
  description:
    "Pause helps you break free from mindless scrolling with gentle breathing exercises, intention prompts, and smart screen time interventions. Reclaim your attention.",
  keywords: "doomscroll, screen time, digital detox, mindfulness, breathing exercise, phone addiction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-18042185164"
        />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18042185164');
          `}
        </Script>
      </head>
      <body
        className={`${dmSerif.variable} ${inter.variable} font-body antialiased`}
      >
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "#4068C8",
              color: "#FEFCF9",
              borderRadius: "12px",
            },
          }}
        />
      </body>
    </html>
  );
}
