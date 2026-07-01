import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
});
export const metadata: Metadata = {
  title: {
    default: "Rent51 – Megbízható bérautó Budapesten",
    template: "%s | Rent51",
  },
  description:
    "Honda járművek bérbeadása Budapesten és vonzáskörzetében. 19 éves Honda tapasztalattal, mindig szervizelt és tiszta autókkal.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu">
      <body className={`${inter.variable} ${syne.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
