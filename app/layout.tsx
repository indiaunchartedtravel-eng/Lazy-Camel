import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
export const metadata: Metadata = {
  title: { default: "Lazy Camel | Jaisalmer Desert Safaris & Experiences", template: "%s | Lazy Camel Jaisalmer" },
  description: "Explore Jaisalmer with Lazy Camel. Discover camel safaris, 4x4 jeep safaris, desert camp stays, private dune dinners and local experiences in Rajasthan.",
  keywords: ["Jaisalmer desert safari", "camel safari Jaisalmer", "Jeep safari Jaisalmer", "private dinner on dunes", "Jaisalmer desert camp", "Thar Desert experiences"],
  openGraph: { title: "Lazy Camel | Discover Jaisalmer", description: "Camel safaris, desert stays and memorable private experiences in the Thar Desert.", type: "website", locale: "en_IN", siteName: "Lazy Camel" },
  twitter: { card: "summary_large_image", title: "Lazy Camel | Jaisalmer Desert Experiences", description: "Find your kind of desert in Jaisalmer, Rajasthan." },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><header><Link className="logo" href="/">LAZY CAMEL <small>JAISALMER · RAJASTHAN</small></Link><nav><Link href="/experiences">Experiences</Link><Link href="/booking">Enquire</Link></nav></header><main>{children}</main><footer><strong>LAZY CAMEL</strong><br />Discover Jaisalmer. Experience the desert.<br />Jaisalmer, Rajasthan, India<br /><small>Preview contact: +91 00000 00000 (demo only)</small></footer></body></html>;
}