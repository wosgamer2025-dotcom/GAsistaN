import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { NetworkSyncListener } from "@/components/NetworkSyncListener";
import { Toaster } from "@/ui/Toaster";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import { Sidebar, MobileNav } from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "G Asistan",
  description: "Kişisel üretkenlik asistanınız",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "G Asistan",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
    themeColor: "#ffffff",
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground selection:bg-primary/20">
        <Providers>
            <NetworkSyncListener />
            <OfflineIndicator />
            <div className="flex min-h-screen">
                <Sidebar />
                <main className="flex-1 md:ml-64 pb-20 md:pb-0 min-h-screen relative">
                    <div className="max-w-7xl mx-auto h-full">
                        {children}
                    </div>
                </main>
            </div>
            <MobileNav />
            <Toaster />
        </Providers>
      </body>
    </html>
  );
}














