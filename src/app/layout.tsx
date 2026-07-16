import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Navigation from "@/components/Navigation";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Baybayin Learn",
  description: "Learn Baybayin through interactive flashcard games.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <div className="container">
          {children}
        </div>
        <Navigation />
      </body>
    </html>
  );
}
