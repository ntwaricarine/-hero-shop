import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "HeroShop | Clothing & Shoes", description: "Discover fresh clothing and footwear at HeroShop." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
