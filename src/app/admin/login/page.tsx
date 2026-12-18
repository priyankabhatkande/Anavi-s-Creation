import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getAdminSession } from "@/lib/auth/admin-session";
import { hasConfiguredAdmin } from "@/repositories/admin-users";

export const metadata: Metadata = {
  title: "Admin Sign In | Anavi's Creation",
  description: "Sign in to the Anavi's Creation store administration portal.",
};

export default async function AdminLoginPage() {
  if (await getAdminSession()) redirect("/admin/dashboard");
  let authConfigured = false;
  try {
    authConfigured = await hasConfiguredAdmin();
  } catch {
    // Keep the login form available; the login API will report database errors.
  }
  return <AdminLoginForm authConfigured={authConfigured} />;
}
