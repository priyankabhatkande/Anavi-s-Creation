import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = { title: "Anavi's Creation | Style That Tells Your Story", description: "Discover beautiful styles crafted for every occasion." };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main>{children}</main></body></html>;
}
