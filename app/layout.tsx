import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import SplashScreen from "@/components/ui/SplashScreen";
import "./globals.css";

const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const grotesk = DM_Sans({
  subsets: ["latin"],
  variable: "--font-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Trinetra Niti Dal | Vision with Conscience",
    template: "%s | Trinetra Niti Dal",
  },
  description:
    "Trinetra Niti Dal — a civic movement for transparent governance, justice, and lok-kalyan. Dharma in policy. Nyaya in practice. Seva in spirit.",
  keywords: [
    "Trinetra Niti Dal",
    "political party",
    "manifesto",
    "governance",
    "India",
    "civic movement",
  ],
  authors: [{ name: "Trinetra Niti Dal" }],
  openGraph: {
    title: "Trinetra Niti Dal",
    description:
      "Vision with conscience. Governance with clarity. Join the movement for lok-kalyan.",
    type: "website",
    locale: "en_IN",
    siteName: "Trinetra Niti Dal",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F9F9F9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${editorial.variable} ${grotesk.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
