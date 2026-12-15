import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MarketGenius AI — Your AI Marketing Team",
  description: "Create better marketing content, improve SEO and grow your business with AI."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
