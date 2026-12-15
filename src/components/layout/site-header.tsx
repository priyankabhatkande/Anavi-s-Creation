import Link from "next/link";
import { Container } from "@/components/layout/container";
export function SiteHeader() {
  return <header className="border-b border-aubergine/10 bg-ivory"><Container className="flex min-h-16 items-center justify-between"><Link className="font-serif text-lg font-semibold tracking-wide text-aubergine" href="/">Anavi&apos;s Creation</Link><span className="hidden text-xs tracking-wide text-charcoal/65 sm:block">Elegance in Every Thread.</span></Container></header>;
}
