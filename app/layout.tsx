import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Plus Jakarta Sans is used as the single typeface across the whole app.
const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Elobright - English Test",
  description: "Advanced English certification test",
};

import CountdownPopup from "@/src/components/CountdownPopup";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jakartaSans.variable} font-sans antialiased`}>
        <CountdownPopup />
        {children}
      </body>
    </html>
  );
}
