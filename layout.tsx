import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mini-Canva",
  description: "A tiny Canva-like editor (MVP)"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="max-w-6xl mx-auto p-6">{children}</div>
      </body>
    </html>
  );
}
