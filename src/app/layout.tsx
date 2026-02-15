import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oslo Customshop | Premium Santa Maria Grills Crafted in Norway",
  description: "Premium Santa Maria grills featuring vintage Campagnolo crank elevators. Handcrafted in Norway. Mastered by fire.",
  keywords: "Santa Maria grill, Norwegian grills, custom grills, outdoor cooking, premium grills, Campagnolo crank",
  openGraph: {
    title: "Oslo Customshop | Premium Santa Maria Grills",
    description: "Premium Santa Maria grills featuring vintage Campagnolo crank elevators. Handcrafted in Norway.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
