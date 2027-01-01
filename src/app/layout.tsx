import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Rock of Hope (ROHO)",
  description: "Preserving heritage. Empowering people. Building hope.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
