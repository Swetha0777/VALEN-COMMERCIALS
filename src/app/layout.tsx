import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VELAN COMMERCIALS | Supermarket & Food-Products Supplier",
  description:
    "Product showcase for VELAN COMMERCIALS — offering fresh vegetables, greens, fruits, spices, and dried & processed food products including onion flakes, tomato dry powder, and drumstick dry powder.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#faf9f5] text-[#18221b] selection:bg-[#1e4d2b] selection:text-white">
        {children}
      </body>
    </html>
  );
}
