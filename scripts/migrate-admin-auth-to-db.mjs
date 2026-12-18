import { existsSync, readFileSync, writeFileSync } from "node:fs";
import nextEnv from "@next/env";
import mongoose from "mongoose";

nextEnv.loadEnvConfig(process.cwd());

try {
  const { MONGODB_URI, ADMIN_LOGIN_EMAIL, ADMIN_LOGIN_PASSWORD_HASH } = process.env;
  if (!MONGODB_URI) throw new Error("Set MONGODB_URI in .env.local before migration.");
  if (!ADMIN_LOGIN_EMAIL || !/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/i.test(ADMIN_LOGIN_PASSWORD_HASH ?? "")) {
    throw new Error("No valid legacy admin credentials were found in .env.local.");
  }

  await mongoose.connect(MONGODB_URI, { bufferCommands: false });
  const admins = mongoose.connection.collection("admin_users");
  await admins.createIndex({ email: 1 }, { unique: true });
  const email = ADMIN_LOGIN_EMAIL.trim().toLowerCase();
  const existingAdmin = await admins.findOne({ role: "admin" });
  const now = new Date();
  if (existingAdmin) {
    await admins.updateOne(
      { _id: existingAdmin._id },
      { $set: { email, passwordHash: ADMIN_LOGIN_PASSWORD_HASH, role: "admin", isActive: true, updatedAt: now } },
    );
  } else {
    await admins.insertOne({ email, passwordHash: ADMIN_LOGIN_PASSWORD_HASH, role: "admin", isActive: true, createdAt: now, updatedAt: now });
  }

  const envPath = ".env.local";
  const previous = existsSync(envPath) ? readFileSync(envPath, "utf8") : "";
  const next = previous.replace(/^(?:ADMIN_LOGIN_EMAIL|ADMIN_LOGIN_PASSWORD_HASH)\s*=.*(?:\r?\n|$)/gm, "");
  writeFileSync(envPath, next, "utf8");
  console.log("Admin account migrated to MongoDB. The database stores only the scrypt password hash; legacy admin variables were removed from .env.local.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Admin migration failed.");
  process.exitCode = 1;
} finally {
  await mongoose.disconnect().catch(() => undefined);
}
