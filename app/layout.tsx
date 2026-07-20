import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trive Beauty Lounge | General Santos City",
  description: "Beauty, wellness and body contouring treatments in General Santos City. Book Trive Beauty Lounge via Messenger.",
  icons: { icon: "/images/logo.jpg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
