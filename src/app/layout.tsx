import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Veda Sandeep Dev",
  description:
    "Curiosity, engineered. Software engineer exploring systems, cloud infrastructure, and modern web applications.",
  keywords: [
    "Veda Sandeep",
    "Software Engineer",
    "Portfolio",
    "Full-Stack Developer",
    "Web Development",
  ],
  authors: [{ name: "Veda Sandeep" }],
  openGraph: {
    title: "Veda Sandeep — Software Engineer",
    description:
      "Curiosity, engineered. Software engineer exploring systems, cloud infrastructure, and modern web applications.",
    url: "https://vedasandeep.me",
    siteName: "Veda Sandeep",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-bg-primary text-text-primary antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
