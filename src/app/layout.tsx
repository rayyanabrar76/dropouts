import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Importing your existing components
import Header from "@/components/Header"; 
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Clothing Store | 2026 Collection",
  description: "High-quality apparel for the modern wardrobe.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Header />
        
        {/* Main handles the layout flow for your Hero and Grids */}
        <main>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}