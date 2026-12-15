import Link from "next/link";
import { Container } from "@/components/layout/container";
export default function NotFound() {
  return <Container className="py-24 text-center"><p className="text-sm font-semibold uppercase tracking-widest text-aubergine">404</p><h1 className="mt-3 text-3xl font-semibold text-aubergine">Page not found</h1><p className="mt-3 text-charcoal/75">The page you are looking for may have moved.</p><Link className="mt-8 inline-block rounded-full bg-aubergine px-6 py-3 text-sm text-ivory" href="/">Return home</Link></Container>;
}
