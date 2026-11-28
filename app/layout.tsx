
import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Providers from "./components/Providers";
const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "My Website";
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
    <html lang="en">
      <body>
        <Providers>
          <Header site={APP_NAME} />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
