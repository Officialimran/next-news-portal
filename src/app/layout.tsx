import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";




const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daily Online News Portal",
  description: "Stay updated with the latest national and international news every day",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {



  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        <main className='min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {children}
        </main>
        <footer className="bg-gray-100 py-12 w-full shadow-md">
          <div className="max-w-7xl mx-auto flex items-center justify-center">
            footer test
          </div>
        </footer>
      </body>
    </html>
  );
}
