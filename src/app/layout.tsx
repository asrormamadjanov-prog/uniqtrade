import type { Metadata } from "next";
import "./globals.css";
import "./premium-home.css";

export const metadata: Metadata = {
  title: {
    default: "UNIQ TRADE INC. | Industrial Procurement & Supply",
    template: "%s | UNIQ TRADE INC.",
  },
  description: "UNIQ TRADE INCORPORATED is a U.S.-based industrial trading company focused on sourcing and supplying spare parts, components and equipment for demanding industrial applications.",
  openGraph: {
    title: "UNIQ TRADE INC. | Industrial Procurement & Supply",
    description: "Industrial spare parts, equipment and procurement support — sourced around your technical requirements.",
    type: "website",
    siteName: "UNIQ TRADE INC.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode;}>) {
  return <html lang="en"><body>{children}</body></html>;
}
