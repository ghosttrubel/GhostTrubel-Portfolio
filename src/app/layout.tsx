import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Oreoluwa O. / GhostTrubel | Portfolio",
  description:
    "Portfolio for David Oreoluwa O., known creatively as GhostTrubel, across full stack development, social media management, and AI video creation."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
