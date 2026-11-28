
import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Providers from "./components/Providers";
const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "My Website";

import Augusta from "next/font/local";

const augusta_font = Augusta({
  src: './fonts/Augusta.otf',
  variable: "--font-augusta",
});

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: "%s | My Website",
  },
  description: "Welcome to my Next.js website.",
  keywords: ["Next.js", "React", "Bootstrap", "Web Development"],
  authors: [{ name: "My Website" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={augusta_font.variable}>
      <body>
        <Providers>
          <Header  />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
