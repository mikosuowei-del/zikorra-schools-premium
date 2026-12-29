import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zikorra-schools-premium.vercel.app"),
  title: {
    default: "Zikorra Schools | Excellence in Education",
    template: "%s | Zikorra Schools",
  },
  description:
    "Discover Zikorra Schools, our academic programmes, facilities, school activities, and admission opportunities.",
  openGraph: {
    title: "Zikorra Schools | Excellence in Education",
    description:
      "Discover Zikorra Schools, our academic programmes, facilities, school activities, and admission opportunities.",
    url: "https://zikorra-schools-premium.vercel.app/",
    siteName: "Zikorra Schools",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "https://zikorra-schools-premium.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Zikorra Schools - Excellence in Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zikorra Schools | Excellence in Education",
    description:
      "Discover Zikorra Schools, our academic programmes, facilities, school activities, and admission opportunities.",
    images: ["https://zikorra-schools-premium.vercel.app/opengraph-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
