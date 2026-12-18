"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { Container } from "@/components/layout/container";

const searchItems = [
  { label: "Sarees", detail: "Banarasi & Kanjeevaram", href: "#category-sarees", type: "Category" },
  { label: "Kurtis", detail: "Chanderi & Chikankari", href: "#category-kurtis", type: "Category" },
  { label: "Dresses", detail: "Evening & Midi Silhouettes", href: "#category-dresses", type: "Category" },
  { label: "Tops", detail: "Organza & Silk Blouses", href: "#category-tops", type: "Category" },
  { label: "Ethnic Wear", detail: "Anarkalis & Festive Sets", href: "#category-ethnic-wear", type: "Category" },
  { label: "Western Wear", detail: "Tailored Co-ords & Blazers", href: "#category-western-wear", type: "Category" },
  { label: "Zari Handwoven Banarasi Saree", detail: "₹14,850 · New Arrival", href: "#new-arrivals", type: "Product" },
  { label: "Sage Chanderi Zardozi Kurti", detail: "₹4,250 · New Arrival", href: "#new-arrivals", type: "Product" },
  { label: "Plum Draped Silk Midi Dress", detail: "₹6,900 · New Arrival", href: "#new-arrivals", type: "Product" },
  { label: "Champagne Embroidered Organza Top", detail: "₹3,450 · New Arrival", href: "#new-arrivals", type: "Product" },
  { label: "New Arrivals", detail: "Explore the latest collection", href: "#new-arrivals", type: "Collection" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return searchItems.slice(0, 5);
    return searchItems.filter((item) => `${item.label} ${item.detail} ${item.type}`.toLowerCase().includes(query)).slice(0, 7);
  }, [searchQuery]);
  useEffect(() => {
    if (!searchOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [searchOpen]);

  if (pathname === "/login" || pathname === "/verify-otp" || pathname.startsWith("/admin")) return null;

  return <>
    <div className="announcement">Complimentary Pan-India Delivery · Handcrafted Exclusively by Anavi&apos;s Creation · UPI, Cards &amp; COD Available</div>
    <header className="site-header">
      <Container className="header-main">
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
        <div className="header-actions">
          <button className="header-search-button" aria-label={searchOpen ? "Close search" : "Search products and categories"} aria-expanded={searchOpen} aria-controls="store-search" onClick={() => setSearchOpen((open) => !open)}>{searchOpen ? <X size={19} /> : <Search size={19} />}</button>
          <Link href="/login" aria-label="My account"><UserRound size={19} /></Link>
          <Link href="#" aria-label="Wishlist"><Heart size={19} /><span className="action-count">2</span></Link>
          <Link href="#" aria-label="Shopping bag"><ShoppingBag size={19} /><span className="action-count">1</span></Link>
        </div>
      </Container>
      <Container><nav className="desktop-nav" aria-label="Store navigation">{["Home", "Sarees", "Kurtis", "Dresses", "Tops", "Ethnic Wear", "Western Wear", "New Arrivals"].map((item) => {
        const slug = item.toLowerCase().replaceAll(" ", "-");
        const href = item === "Home" ? "#top" : item === "New Arrivals" ? "#new-arrivals" : `#category-${slug}`;
        return <Link href={href} key={item} className={item === "Home" ? "active" : ""}>{item}</Link>;
      })}</nav></Container>
      {searchOpen && <div className="search-layer" id="store-search">
        <button className="search-backdrop" aria-label="Close search" onClick={() => setSearchOpen(false)} />
        <div className="search-panel" role="dialog" aria-label="Search the store">
          <label htmlFor="store-search-input">Search the collection</label>
          <div className="search-input-wrap"><Search size={18} aria-hidden="true" /><input id="store-search-input" type="search" autoFocus placeholder="Try sarees, kurtis, dresses…" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} /><button type="button" aria-label="Clear search" onClick={() => setSearchQuery("")}><X size={16} /></button></div>
          <p className="search-caption">{searchQuery.trim() ? "Search results" : "Popular searches"}</p>
          {searchResults.length ? <ul className="search-results">{searchResults.map((item) => <li key={item.label}><Link href={item.href} onClick={() => setSearchOpen(false)}><span><strong>{item.label}</strong><small>{item.detail}</small></span><em>{item.type}</em></Link></li>)}</ul> : <p className="search-empty">No matches found. Try a category such as sarees or kurtis.</p>}
        </div>
      </div>}
    </header>
  </>;
}
