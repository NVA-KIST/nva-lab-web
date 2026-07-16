import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neural Vision Algorithm Lab",
  description: "Neural Vision Algorithm Lab at KIST"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
