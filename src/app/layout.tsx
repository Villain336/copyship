import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "CopyShip — Generate Legal Pages for Your SaaS in 60 Seconds",
  description:
    "Every app needs Terms of Service, Privacy Policy, Cookie Policy, and more. CopyShip generates legally-informed policy pages from a simple questionnaire.",
  keywords: [
    "terms of service generator",
    "privacy policy generator",
    "SaaS legal pages",
    "cookie policy",
    "GDPR compliance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", geistSans.variable)}>
        {children}
      </body>
    </html>
  );
}
