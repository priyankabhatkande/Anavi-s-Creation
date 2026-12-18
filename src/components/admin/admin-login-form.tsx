"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, TriangleAlert } from "lucide-react";

const editorialImage = "/images/admin-login-editorial.jpg";

function BrandMark() {
  return (
    <svg className="admin-login-mark" width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="42" height="42" rx="2" stroke="#D6B77A" strokeWidth="1.25" />
      <path d="M13 31L20.5 12L28 31" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.8 25H25.2" stroke="#D6B77A" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M32.5 16.5C30.8 14.3 28.1 13 25 13C19.5 13 15 17.2 15 22.5C15 27.8 19.5 32 25 32C28.2 32 30.9 30.6 32.6 28.4" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function AdminLoginForm({ authConfigured }: { authConfigured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");

    const normalizedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid admin email address.");
      return;
    }
    if (password.length < 6) {
      setError("Please enter your password.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/v1/admin/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail, password, rememberMe }),
      });
      const result = await response.json() as { success?: boolean; message?: string; error?: { code?: string; message?: string }; data?: { redirectTo?: string } };
      if (!response.ok || !result.success) {
        if (result.error?.code === "ADMIN_AUTH_NOT_CONFIGURED") {
          setError(result.error.message ?? "Admin sign-in is not configured. Run npm run admin:setup in the project terminal.");
          return;
        }
        setError(result.error?.message ?? "Sign-in failed. Please try again.");
        return;
      }
      router.replace(result.data?.redirectTo ?? "/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to reach the sign-in service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function requestPasswordReset() {
    setError("");
    setNotice("Password reset instructions can be requested from your store owner account.");
  }

  return (
    <div className="admin-login-layout">
      <section
        className="admin-login-editorial"
        style={{ backgroundImage: `url("${editorialImage}")` }}
        aria-label="Anavi's Creation brand"
      >
        <div className="admin-login-brand">
          <BrandMark />
          <span><strong>ANAVI&apos;S</strong><small>CREATION</small></span>
        </div>
        <span className="admin-login-rule" aria-hidden="true" />
        <p>“Elegance in Every Thread.”</p>
      </section>

      <section className="admin-login-main" aria-labelledby="admin-login-title">
        <div className="admin-login-topline">
          <Link className="admin-store-link" href="/">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Storefront</span>
          </Link>
          <span className="admin-portal-badge">Admin Portal</span>
        </div>

        <div className="admin-login-content">
          <header className="admin-login-heading">
            <h1 id="admin-login-title">Welcome Back, Admin</h1>
            <p>Sign in to manage your Anavi&apos;s Creation store.</p>
          </header>

          <form className="admin-login-card" onSubmit={submit} noValidate>
            {!authConfigured && !error && (
              <div className="admin-login-config-notice" role="status">
                <p>Admin sign-in is not set up yet. In the project terminal, run <code>npm run admin:setup</code> to create the first admin account.</p>
              </div>
            )}
            {error && (
              <div className="admin-login-alert" role="alert">
                <TriangleAlert size={17} aria-hidden="true" />
                <p>{error}</p>
              </div>
            )}

            <label className="admin-login-field" htmlFor="admin-email">
              <span>Email Address</span>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                placeholder="admin@anaviscreation.in"
                value={email}
                onChange={(event) => { setEmail(event.target.value); setError(""); setNotice(""); }}
                aria-invalid={Boolean(error)}
              />
            </label>

            <div className="admin-login-field">
              <label htmlFor="admin-password">Password</label>
              <div className="admin-password-control">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => { setPassword(event.target.value); setError(""); setNotice(""); }}
                  aria-invalid={Boolean(error)}
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((shown) => !shown)}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="admin-login-options">
              <label className="admin-remember-control">
                <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
                <span>Remember Me</span>
              </label>
              <button className="admin-forgot-button" type="button" onClick={requestPasswordReset}>
                Forgot Password?
              </button>
            </div>

            <button className="admin-submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Signing In…" : "Sign In"}
            </button>

            {notice && <p className="admin-login-notice" role="status">{notice}</p>}
          </form>
        </div>

        <footer className="admin-login-footer">
          Authorized access only · ANAVI&apos;S CREATION Store Administration
        </footer>
      </section>
    </div>
  );
}
