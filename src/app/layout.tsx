import type { Metadata } from "next";
import { Vazirmatn, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap"
});

export const metadata: Metadata = {
  title: "آذین چاپ البرز | چاپ و بسته‌بندی انعطاف‌پذیر، روتوگراور، فلکسو و لیبل",
  description:
    "مجتمع تخصصی چاپ و بسته‌بندی آذین چاپ البرز — ارائه راهکارهای چاپ روتوگراور، فلکسو، لمینت چندلایه، لیبل‌های شرینک اسلیو و رول در شهرک صنعتی کاسپین قزوین."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" data-theme="monochrome" className={`${vazirmatn.variable} ${jakarta.variable}`}>
      <body className="font-fa antialiased selection:bg-neutral-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
