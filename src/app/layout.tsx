import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "AgriConnect Modern",
  description:
    "Modern, AI-enabled agriculture marketplace with secure role-based workflows for farmers, buyers, and admins."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="mx-auto min-h-[calc(100vh-64px)] max-w-7xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
