import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { Container } from "@/components/layout/container";

export function SiteHeader() {
  return <header className="site-header"><Container className="header-main">
    <button className="mobile-menu" aria-label="Open menu"><Menu size={21} /></button>
    <Link className="brand-lockup" href="/" aria-label="Anavi's Creation home">
      <svg className="brand-mark" width="40" height="40" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="1" y="1" width="42" height="42" rx="2" stroke="#D6B77A" strokeWidth="1.25" />
        <path d="M13 31L20.5 12L28 31" stroke="#48263F" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.8 25H25.2" stroke="#D6B77A" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M32.5 16.5C30.8 14.3 28.1 13 25 13C19.5 13 15 17.2 15 22.5C15 27.8 19.5 32 25 32C28.2 32 30.9 30.6 32.6 28.4" stroke="#48263F" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className="brand-type"><span className="brand-wordmark">Anavi&apos;s</span><span className="brand-caption">Creation</span></span>
    </Link>
    <div className="header-actions"><button aria-label="Search"><Search size={19} /></button><Link href="#" aria-label="My account"><UserRound size={19} /></Link><Link href="#" aria-label="Wishlist"><Heart size={19} /><span className="action-count">2</span></Link><Link href="#" aria-label="Shopping bag"><ShoppingBag size={19} /><span className="action-count">1</span></Link></div>
  </Container></header>;
}
