import type { Metadata } from "next";
import { outfit, geist, jetbrainsMono } from "@/lib/fonts";
import { ThemeProvider } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ali Raza | Full Stack Developer",
  description:
    "Full Stack Developer with 5+ years of experience building responsive and scalable web applications using React.js, Next.js, TypeScript, Node.js, and MERN stack. Lahore, Pakistan.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MERN Stack",
    "Software Engineer",
    "Lahore",
    "Pakistan",
  ],
  authors: [{ name: "Ali Raza" }],
  creator: "Ali Raza",
  openGraph: {
    title: "Ali Raza | Full Stack Developer",
    description:
      "Full Stack Developer building responsive and scalable web applications with React.js, Next.js, and Node.js.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Raza | Full Stack Developer",
    description:
      "Full Stack Developer with 5+ years of experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${geist.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
