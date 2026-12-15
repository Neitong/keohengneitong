import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LoadingScreen from "@/components/LoadingScreen";
import Providers from "@/components/Providers";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Calistoga, Inter, Kantumruy_Pro, Moul } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});
const calistoga = Calistoga({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
});
// Only downloaded once Khmer is selected (see --font-khmer in globals.css)
const kantumruy = Kantumruy_Pro({
  subsets: ["khmer"],
  variable: "--font-kantumruy",
  weight: ["400", "500", "600", "700"],
  preload: false,
});
const moul = Moul({
  subsets: ["khmer"],
  variable: "--font-moul",
  weight: ["400"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Neitong",
  description: "My personal site to showcase my developer work and opinions.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "flex min-h-dvh flex-col bg-background font-sans antialiased",
          inter.variable,
          calistoga.variable,
          kantumruy.variable,
          moul.variable,
        )}
      >
        <Providers>
          <LoadingScreen />
          <Header />
          <div className="mx-auto flex w-full max-w-3xl grow flex-col px-5 has-[[data-project-page]]:max-w-none has-[[data-project-page]]:px-0 sm:px-8 sm:has-[[data-project-page]]:px-0">
            <main className="grow">{children}</main>
          </div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
