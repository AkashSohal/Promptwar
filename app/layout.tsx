import type { Metadata } from "next";

import { Toaster } from "@/components/ui/toaster";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MarketMate AI — Your AI Marketing Partner for Smarter Business Growth",
    template: "%s · MarketMate AI",
  },
  description:
    "MarketMate AI helps small businesses, local shops, restaurants and home-based businesses plan campaigns, generate content and grow — without hiring an agency.",
  keywords: [
    "AI marketing",
    "small business marketing",
    "content generator",
    "campaign planner",
    "MarketMate AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
