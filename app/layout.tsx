import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neural Vision Algorithm Lab",
  description: "Neural Vision Algorithm Lab at KIST",
  icons: {
    icon: [{ url: "/assets/nva-logo.png", type: "image/png" }],
    apple: [{ url: "/assets/nva-logo.png", type: "image/png" }]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
