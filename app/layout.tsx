import type { Metadata } from "next";
import { withBasePath } from "@/lib/base-path";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neural Vision Algorithm Lab",
  description: "Neural Vision Algorithm Lab at KIST",
  icons: {
    icon: [{ url: withBasePath("/assets/nva-logo.png"), type: "image/png" }],
    apple: [{ url: withBasePath("/assets/nva-logo.png"), type: "image/png" }]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
