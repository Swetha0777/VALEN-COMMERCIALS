import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VELAN COMMERCIALS | Supermarket & Food-Products Supplier",
  description:
    "Product showcase for VELAN COMMERCIALS — offering fresh vegetables, greens, spices, and dried & processed food products including onion flakes, tomato dry powder, and drumstick dry powder.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f2] text-[#1a1f1b] selection:bg-[#1b432b] selection:text-[#faf8f2]">
        {children}
      </body>
    </html>
  );
}
