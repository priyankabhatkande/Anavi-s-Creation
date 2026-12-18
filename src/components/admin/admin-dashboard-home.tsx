"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, LogOut, ShieldCheck } from "lucide-react";

export function AdminDashboardHome({ email }: { email: string }) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    setIsSigningOut(true);
    setError("");
    try {
      await fetch("/api/v1/admin/auth/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Unable to sign out. Please try again.");
      setIsSigningOut(false);
    }
  }

  return (
    <div className="admin-dashboard-page">
      <header className="admin-dashboard-header">
        <Link className="admin-dashboard-brand" href="/">ANAVI&apos;S <span>CREATION</span></Link>
        <button className="admin-dashboard-signout" type="button" onClick={signOut} disabled={isSigningOut}>
          <LogOut size={16} aria-hidden="true" /> {isSigningOut ? "Signing out…" : "Sign out"}
        </button>
      </header>
      <section className="admin-dashboard-welcome">
        <ShieldCheck size={34} strokeWidth={1.4} aria-hidden="true" />
        <p className="admin-dashboard-eyebrow">Admin Portal</p>
        <h1>Welcome to your store, Admin.</h1>
        <p className="admin-dashboard-email">Signed in as {email}</p>
        <p className="admin-dashboard-note">Your admin sign-in is working. Store management pages will appear here as they are built.</p>
        {error && <p role="alert" className="admin-dashboard-error">{error}</p>}
        <Link className="admin-dashboard-back" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to storefront</Link>
      </section>
    </div>
  );
}
