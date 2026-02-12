import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-primary",
});

export const metadata: Metadata = {
  title: "Convene | Where Black Technologists Gather, Build, and Thrive",
  description: "A community-first event and ticketing platform designed specifically for Black tech conferences, developer meetups, pitch nights, and professional gatherings.",
  keywords: ["Black tech", "tech events", "developer meetups", "conferences", "networking", "community"],
  openGraph: {
    title: "Convene | Where Black Technologists Gather, Build, and Thrive",
    description: "A community-first event and ticketing platform for Black tech professionals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={plusJakartaSans.variable} suppressHydrationWarning>
        <Providers>
          <div className="app-container">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}

