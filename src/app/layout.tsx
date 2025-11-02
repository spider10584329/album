import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Album Scrum - Layout Editor",
  description: "Yearbook AI Cloud Service - Album Layout Editor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
