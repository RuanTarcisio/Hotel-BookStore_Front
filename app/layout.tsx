// app/layout.tsx
import type { Metadata } from "next";
import { Marcellus, Urbanist } from "next/font/google";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";
import { ClientSideInitializer } from "@/components/ClientSideInitializer";
import ConditionalLayout from "@/components/ConditionalLayout";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  weight: ["400"],
  subsets: ["latin"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Seu App",
  description: "Descrição do seu app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${urbanist.variable} ${marcellus.variable} antialiased`}>
        <ClientSideInitializer>
          <ConditionalLayout>
            {children}
          </ConditionalLayout>
          <Toaster richColors />
        </ClientSideInitializer>
      </body>
    </html>
  );
}