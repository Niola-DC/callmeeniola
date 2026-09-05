import type { Metadata } from "next";
import { Fraunces, Archivo, Space_Mono } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const body = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Eniola Fanegan — Software Engineer",
    template: "%s | Eniola Fanegan",
  },
  description:
    "Eniola Fanegan is a software engineer building digital products — selected work, a case-study-first portfolio, experience, and writing.",
  keywords: [
    "Eniola Fanegan",
    "Eniola C. Fanegan",
    "Software Engineer",
    "Frontend Developer",
    "Full-Stack Developer",
    "Mobile Developer",
    "React",
    "React Native",
    "Next.js",
    "TypeScript",
    "Lagos",
  ],
  authors: [{ name: "Eniola Fanegan" }],
  creator: "Eniola Fanegan",
  publisher: "Eniola Fanegan",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Eniola Fanegan — Software Engineer",
    description:
      "Software engineer building digital products. Selected work, experience, and writing.",
    siteName: "Eniola Fanegan",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://media.licdn.com/dms/image/v2/D4D03AQHzWnQeOIaS3A/profile-displayphoto-crop_800_800/B4DZk4UYjSJYAM-/0/1757586493575?e=1762992000&v=beta&t=SlLHYJSFGHlVElTU6Q6r_G-XloVBCZulcCt_J14VOxA",
        width: 1200,
        height: 630,
        alt: "Eniola Fanegan — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eniola Fanegan — Software Engineer",
    description: "Software engineer building digital products.",
    creator: "@eniola_merem",
  },
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
