import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KYC Auth Platform",
  description: "Frictionless OTP and Automated KYC Demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}