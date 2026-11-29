import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase: new URL(process.env.AUTH_URL || "https://arlandatoursandtravel.com"),
 title: { default: "Arlanda Tours & Travel | Guest Feedback", template: "%s | Arlanda Tours & Travel" },
 description: "Travelled with Arlanda Tours & Travel? Fill in our short form to send your safari feedback to our team.",
 openGraph: { title: "Arlanda Tours & Travel | Guest Feedback", description: "Send your safari feedback to the Arlanda team.", images: [{ url: "/images/giraffes-sunrise.jpg", width: 736, height: 1104 }], type: "website" },
};
export const viewport: Viewport = { themeColor: "#213f7b", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-soft">Skip to content</a>{children}</body></html>; }
