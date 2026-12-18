import "server-only";
import { z } from "zod";
const databaseEnvSchema = z.object({ MONGODB_URI:z.string().min(1) });
const serverEnvSchema = z.object({ NODE_ENV:z.enum(["development","test","production"]).default("development"), MONGODB_URI:z.string().min(1), AUTH_SESSION_SECRET:z.string().min(32), AWS_REGION:z.string().min(1), AWS_S3_BUCKET:z.string().min(1), AWS_ACCESS_KEY_ID:z.string().optional(), AWS_SECRET_ACCESS_KEY:z.string().optional() });
const publicEnvSchema = z.object({ NEXT_PUBLIC_APP_URL:z.string().url().default("http://localhost:3000") });
export function getServerEnv() { return serverEnvSchema.parse(process.env); }
export function getDatabaseEnv() { return databaseEnvSchema.parse(process.env); }
export function getPublicEnv() { return publicEnvSchema.parse(process.env); }

const sessionSecretSchema = z.string().min(32);

export function getAuthSessionSecret() {
  return sessionSecretSchema.parse(process.env.AUTH_SESSION_SECRET);
}
