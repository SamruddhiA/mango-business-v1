import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Konkan Alphonso — Farm-sourced mangoes",
  description: "Farm-sourced Alphonso mangoes from the Konkan, delivered to your door. Order on WhatsApp.",
  openGraph: { title: "Konkan Alphonso", description: "Farm-sourced Alphonso mangoes from the Konkan.", type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Inter:wght@400;500;600&display=swap" />
      </head>
      <body><StoreProvider>{children}</StoreProvider></body>
    </html>
  );
}
