import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Eniola Fanegan | Software Engineer",
    template: "%s | Eniola Fanegan",
  },
  description:
    "Eniola Fanegan is a passionate Software Engineer specializing in full-stack web development with React, Spring Boot, and modern web technologies. Explore projects, experience, and articles.",
  keywords: [
    "Eniola Fanegan",
    "Eniola C. Fanegan",
    "Software Engineer",
    "Full-Stack Developer",
    "React Developer",
    "Spring Boot",
    "JavaScript",
    "TypeScript",
    "Frontend Developer",
    "Backend Developer",
    "Web Developer",
  ],
  // authors: [{ name: "Eniola Fanegan", url: "https://eniolafanegan.dev" }],
  authors: [{ name: "Eniola Fanegan" }],
  creator: "Eniola Fanegan",
  publisher: "Eniola Fanegan",
  // metadataBase: new URL("https://eniolafanegan.dev"),
  alternates: {
    // canonical: "https://eniolafanegan.dev",
  },
  openGraph: {
    title: "Eniola Fanegan | Software Engineer",
    description:
      "Building modern web experiences with React, TypeScript, and Spring Boot. Explore my portfolio and development journey.",
    // url: "https://eniolafanegan.dev",
    siteName: "Eniola Fanegan",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://media.licdn.com/dms/image/v2/D4D03AQHzWnQeOIaS3A/profile-displayphoto-crop_800_800/B4DZk4UYjSJYAM-/0/1757586493575?e=1762992000&v=beta&t=SlLHYJSFGHlVElTU6Q6r_G-XloVBCZulcCt_J14VOxA",
        width: 1200,
        height: 630,
        alt: "Eniola Fanegan - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eniola Fanegan | Software Engineer",
    description:
      "Full-stack engineer crafting high-performing web applications with React, TypeScript, and Spring Boot.",
    creator: "@eniola_merem",
    // images: ["https://eniolafanegan.dev/og-image.jpg"],
  },
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="robots" content="index, follow" />
        {/* <meta
          name="google-site-verification"
          content="YOUR_GOOGLE_VERIFICATION_CODE"
        /> */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
