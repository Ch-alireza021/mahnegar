import type { Metadata } from "next";
import { Baloo_Bhaijaan_2, Inter, Playfair_Display, Vazirmatn } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const baloo = Baloo_Bhaijaan_2({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mahnegar.vercel.app"),
  title: {
    default: "ماه‌نگار | همراه هوشمند سلامت و چرخه قاعدگی",
    template: "%s | ماه‌نگار",
  },
  description:
    "ماه‌نگار وب‌اپ دوزبانه برای پیگیری چرخه قاعدگی، ثبت روزانه، تقویم شمسی و میلادی، پیش‌بینی و گزارش سلامت است.",
  applicationName: "MahNegar",
  keywords: [
    "ماه‌نگار",
    "MahNegar",
    "چرخه قاعدگی",
    "period tracker",
    "تقویم شمسی",
  ],
  authors: [{ name: "MahNegar" }],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    alternateLocale: ["en_US"],
    title: "ماه‌نگار",
    description: "همراه هوشمند سلامت و چرخه قاعدگی شما",
    siteName: "MahNegar",
  },
  twitter: {
    card: "summary",
    title: "ماه‌نگار",
    description: "همراه هوشمند سلامت و چرخه قاعدگی شما",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-palette="blossom"
      data-audience="young"
      className={`${baloo.variable} ${vazirmatn.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
