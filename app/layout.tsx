import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Le Chemin — French for Canadian PR",
  description: "Your 6-month French course for NCLC 7 and Canadian permanent residency",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main style={{ minHeight: "100vh", paddingBottom: "60px" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
