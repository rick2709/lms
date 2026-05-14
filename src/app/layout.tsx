import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LXP — Learn Without Limits | Online Courses & Certificates",
  description:
    "Access 200+ expert-led courses, professional certificates, and career programmes. Join 50,000+ learners on LXP — Zimbabwe's leading learning platform.",
  keywords: "online courses, certificates, e-learning, LXP, professional development, Zimbabwe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sourceSans.variable}>
      <body className="bg-white text-lxp-text antialiased">
        {children}
      </body>
    </html>
  );
}
