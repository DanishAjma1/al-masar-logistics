import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { QuoteProvider } from "@/components/QuoteContext";
import { LanguageProvider } from "@/components/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al-Masar Logistics UAE | Corporate Relocations & GCC Freight",
  description:
    "ISO 9001 certified UAE corporate relocations, JAFZA bonded warehousing, Mirsal-2 customs brokerage, and 24/7 GPS-tracked GCC road & sea freight.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${syne.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--fg)] antialiased">
        <LanguageProvider>
          <QuoteProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </QuoteProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
