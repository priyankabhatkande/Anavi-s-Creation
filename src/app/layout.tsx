import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = { title: "Anavi's Creation | Elegance in Every Thread", description: "Thoughtful style, crafted for you." };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main>{children}</main></body></html>;
}
