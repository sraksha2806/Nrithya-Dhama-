
import type { Metadata } from "next";
import "./globals.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "Nrithya Dhama | Temple of Fine Arts",
  description:
    "Celebrating Indian classical dance, culture and heritage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}

        <Footer />

        <Chatbot />
      </body>
    </html>
  );
}
