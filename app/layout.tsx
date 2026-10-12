import type { Metadata } from "next";
import { IBM_Plex_Sans_Hebrew, Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { contact } from "@/content/site";

const plex = IBM_Plex_Sans_Hebrew({
  variable: "--font-plex",
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700"],
});

const frank = Frank_Ruhl_Libre({
  variable: "--font-frank",
  subsets: ["hebrew", "latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(contact.siteUrl),
  title: {
    default: "דפי והכלבהבים | כלבנות טיפולית ואילוף כלבים",
    template: "%s | דפי והכלבהבים",
  },
  description:
    "כלבנות טיפולית ואילוף כלבים במשק בבית יהושע: מפגשים אישיים, פחד מכלבים, ליווי משפחתי, תוכניות למסגרות חינוך, הרצאות וסדנאות לארגונים.",
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "דפי והכלבהבים",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "דפי והכלבהבים" }],
  },
  icons: {
    icon: [{ url: "/images/icon-32.png", sizes: "32x32" }, { url: "/images/icon-192.png", sizes: "192x192" }],
    apple: "/images/icon-180.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${plex.variable} ${frank.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
        >
          דילוג לתוכן
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
