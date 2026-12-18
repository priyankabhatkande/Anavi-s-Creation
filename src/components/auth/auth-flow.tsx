"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

const editorialImage = "/images/customer-login-editorial.jpg";

function BrandMark() {
  return (
    <div className="auth-brand" aria-label="Anavi's Creation">
      <svg width="42" height="42" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="42" height="42" rx="2" stroke="#D6B77A" strokeWidth="1.25" />
        <path d="M13 31L20.5 12L28 31" stroke="#48263F" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.8 25H25.2" stroke="#D6B77A" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M32.5 16.5C30.8 14.3 28.1 13 25 13C19.5 13 15 17.2 15 22.5C15 27.8 19.5 32 25 32C28.2 32 30.9 30.6 32.6 28.4" stroke="#48263F" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className="auth-brand-type"><span>ANAVI&apos;S</span><small>CREATION</small></span>
    </div>
  );
}

function EditorialPanel() {
  return (
    <section className="auth-editorial" style={{ backgroundImage: `url("${editorialImage}")` }} aria-label="Anavi's Creation editorial">
      <div className="auth-editorial-copy">
        <span>Elegance in Every Thread.</span>
        <h2>Discover your style.<br />Celebrate your elegance.</h2>
      </div>
    </section>
  );
}

function LegalNote() {
  return (
    <p className="auth-legal">
      By continuing, you agree to Anavi&apos;s Creation&apos;s <Link href="#terms">Terms &amp; Conditions</Link> and <Link href="#privacy">Privacy Policy</Link>.
    </p>
  );
}

export function CustomerLogin() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedMobile = mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.");
      return;
    }
    router.push(`/verify-otp?mobile=${normalizedMobile}`);
  }

  return (
    <div className="auth-screen">
      <EditorialPanel />
      <section className="auth-main" aria-label="Customer sign in">
        <div className="auth-topline">
          <Link className="auth-back" href="/"><ArrowLeft size={16} />Back to Store</Link>
          <span>Secure OTP Sign In</span>
        </div>

        <section className="auth-content" aria-labelledby="login-title">
          <BrandMark />
          <div className="auth-heading">
            <h1 id="login-title">Welcome Back!</h1>
            <p>Sign in to explore your favourite styles and continue your shopping journey.</p>
          </div>

          <form className="auth-form" onSubmit={submit} noValidate>
            <div className="auth-field">
              <label htmlFor="mobile-number">Mobile Number</label>
              <div className="auth-phone-control">
                <label className="auth-country" htmlFor="country-code">Country code
                  <select id="country-code" aria-label="Country code" defaultValue="+91"><option value="+91">IN&nbsp; +91</option></select>
                </label>
                <input
                  id="mobile-number"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  placeholder="Enter your 10-digit mobile number"
                  value={mobile}
                  aria-describedby={error ? "mobile-error" : undefined}
                  aria-invalid={Boolean(error)}
                  onChange={(event) => {
                    setMobile(event.target.value.replace(/\D/g, "").slice(0, 10));
                    setError("");
                  }}
                />
              </div>
              {error && <p className="auth-error" id="mobile-error" role="alert">{error}</p>}
            </div>
            <button className="auth-primary-button" type="submit">Continue</button>
            <p className="auth-hint">OTP sign-in will be available once SMS delivery is connected.</p>
          </form>
          <LegalNote />
        </section>

        <footer className="auth-footer">New to Anavi&apos;s Creation? Your account will be created when you verify your mobile number.</footer>
      </section>
    </div>
  );
}

export function OtpVerification({ mobile }: { mobile: string }) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(30);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((current) => current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  function updateDigit(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setDigits((current) => current.map((item, position) => position === index ? digit : item));
    setError("");
    if (digit && index < 5) inputRefs.current[index + 1]?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (digits.some((digit) => digit === "")) {
      setError("Enter all 6 digits to continue.");
      inputRefs.current[digits.findIndex((digit) => digit === "")]?.focus();
      return;
    }
    setError("OTP verification is not connected yet. No code can be confirmed.");
  }

  function resend() {
    setDigits(["", "", "", "", "", ""]);
    setError("");
    setResent(true);
    setSeconds(30);
    inputRefs.current[0]?.focus();
  }

  const formattedMobile = /^[6-9]\d{9}$/.test(mobile)
    ? `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`
    : "+91 your mobile number";

  return (
    <div className="auth-screen">
      <EditorialPanel />
      <section className="auth-main" aria-label="OTP verification">
        <div className="auth-topline">
          <Link className="auth-back" href="/login"><ArrowLeft size={16} />Change Mobile Number</Link>
          <span>Step 2 of 2</span>
        </div>

        <section className="auth-content otp-content" aria-labelledby="otp-title">
          <BrandMark />
          <div className="auth-heading">
            <h1 id="otp-title">Verify Your Mobile Number</h1>
            <p>Enter the 6-digit verification code for <strong>{formattedMobile}</strong>.</p>
          </div>

          <form className="auth-form otp-form" onSubmit={submit} noValidate>
            <fieldset className="otp-fieldset">
              <legend>Enter 6-Digit OTP</legend>
              <div className="otp-inputs" role="group" aria-label="6-digit OTP verification code">
                {digits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(node) => { inputRefs.current[index] = node; }}
                    className="otp-digit"
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    aria-label={`OTP digit ${index + 1}`}
                    value={digit}
                    onChange={(event) => updateDigit(index, event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Backspace" && !digit && index > 0) inputRefs.current[index - 1]?.focus();
                    }}
                    onPaste={(event) => {
                      const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
                      if (!pasted) return;
                      event.preventDefault();
                      setDigits(Array.from({ length: 6 }, (_, position) => pasted[position] ?? ""));
                      setError("");
                      inputRefs.current[Math.min(pasted.length, 5)]?.focus();
                    }}
                  />
                ))}
              </div>
              {error && <p className="auth-error" role="alert">{error}</p>}
            </fieldset>

            <button className="auth-primary-button" type="submit">Verify &amp; Continue</button>

            <div className="otp-resend-row">
              {seconds > 0
                ? <span>Resend OTP in <strong>{seconds}</strong>s</span>
                : <button className="auth-text-button" type="button" onClick={resend}>Resend OTP</button>}
              <Link href="/login">Change Mobile Number</Link>
            </div>

            {resent && <p className="otp-status" role="status"><CheckCircle2 size={16} /> OTP delivery is not connected yet.</p>}
          </form>
          <LegalNote />
        </section>

        <footer className="auth-footer">New to Anavi&apos;s Creation? Your account will be created when you verify your mobile number.</footer>
      </section>
    </div>
  );
}
