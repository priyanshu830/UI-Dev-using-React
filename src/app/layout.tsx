import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Settings | Analytics Dashboard",
  description: "LLM usage, cost, and productivity analytics dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-100 font-sans">
        {children}
      </body>
    </html>
  );
}
