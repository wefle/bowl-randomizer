import type { Metadata } from "next";
import { Ultra, Poppins } from 'next/font/google'
import "./globals.css";

const ultra = Ultra({ 
  subsets: ['latin'], 
  weight: '400',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: '600',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Bowl Randomizer",
  description: "Eine kleine Webanwendung, die per Zufall (leckere) Bowl-Rezepte zusammenstellt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
