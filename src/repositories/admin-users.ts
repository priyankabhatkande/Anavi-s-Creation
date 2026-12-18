import "server-only";
import { connectToDatabase } from "@/lib/db/mongodb";
import { AdminUserModel } from "@/models/admin-user";

export async function hasConfiguredAdmin(): Promise<boolean> {
  await connectToDatabase();
  return Boolean(await AdminUserModel.exists({ role: "admin", isActive: true }));
}

export async function findAdminByEmail(email: string) {
  await connectToDatabase();
  return AdminUserModel.findOne({ email: email.trim().toLowerCase(), isActive: true })
    .select({ email: 1, passwordHash: 1, role: 1, isActive: 1 })
    .lean();
}
