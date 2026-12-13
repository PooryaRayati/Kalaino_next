import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Providers } from "./providers/providers";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kalaino",
  description: "Kalaino shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    // className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex relative h-full flex-col items-center dark:bg-[#050016]">
        <Providers>
          {children}
        </Providers>
      </body>

    </html>
  );
}
