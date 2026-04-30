import { ReactElement, ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LogiCalc | Premium Logistics Calculator",
  description: "Advanced freight and logistics cost calculator for modern shipping.",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: ReactNode;
}>): ReactElement => {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="font-sans min-h-screen bg-background text-foreground selection:bg-primary/10">
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
