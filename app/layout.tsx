import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DREAM RIDE | Premium Motorcycle Rentals",
  description: "Turning Dreams Into Reality. Premium international motorcycle rental brand offering luxury sport, cruiser, touring, and adventure motorcycles.",
  icons: {
    icon: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full dark">
      <body className="min-h-full flex flex-col bg-[#050505] text-[#f5f5f5] selection:bg-white selection:text-black font-sans">
        {children}
      </body>
    </html>
  );
}
