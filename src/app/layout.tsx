import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase: new URL(process.env.AUTH_URL || "https://arlandatoursandtravel.com"),
 title: { default: "Arlanda Tours & Travel | Guest Personal Information", template: "%s | Arlanda Tours & Travel" },
 description: "Travelling with Arlanda Tours & Travel? Fill in our short form to share your personal information with our team.",
 openGraph: { title: "Arlanda Tours & Travel | Guest Personal Information", description: "Share your personal information with the Arlanda team.", images: [{ url: "/images/sunset-hero.jpg", width: 640, height: 360 }], type: "website" },
};
export const viewport: Viewport = { themeColor: "#183c84", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" suppressHydrationWarning><body><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-soft">Skip to content</a>{children}</body></html>; }
