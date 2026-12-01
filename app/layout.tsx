import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relax Studio — Creative Digital Agency",
  description: "An independent creative studio building distinctive brands, digital experiences and visual stories.",
  metadataBase: new URL("https://relaxstudio.agency"),
  openGraph: { title: "Relax Studio — Creative Digital Agency", description: "Make your brand impossible to ignore.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}