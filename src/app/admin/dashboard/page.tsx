import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin-session";
import { AdminDashboardHome } from "@/components/admin/admin-dashboard-home";

export const metadata = { title: "Admin Dashboard | Anavi's Creation" };

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return <AdminDashboardHome email={session.email} />;
}
