import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simon Fullstack",
  description: "Minha jornada como programador fullstack"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Navbar />
        {/* quando a navbar é fixa, adicionamos padding-top para evitar sobreposição */}
        <main className="max-w-5xl mx-auto px-4 py-8 pt-28">{children}</main>
        <Footer />
      </body>
    </html>
  );
}