import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TrueLead — Verified Leads, Ready to Send Outreach",
  description:
    "Stop guessing which leads are worth your time. Upload a spreadsheet and get a verified company snapshot, a legitimacy check, and a ready-to-edit outreach email for every prospect — you always have the final say before anything goes out.",
};

// Without this, mobile browsers render at a desktop-width virtual viewport
// and shrink everything to fit, defeating every responsive class in the
// app — this is a framework-level requirement, not optional polish.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
