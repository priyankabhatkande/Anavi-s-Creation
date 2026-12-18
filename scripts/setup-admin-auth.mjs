import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import nextEnv from "@next/env";
import mongoose from "mongoose";

nextEnv.loadEnvConfig(process.cwd());

function askHidden(prompt) {
  return new Promise((resolve, reject) => {
    if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
      reject(new Error("Run npm run admin:setup in an interactive terminal."));
      return;
    }
    stdout.write(prompt);
    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    const onData = (character) => {
      if (character === "\u0003") {
        stdin.setRawMode(false);
        stdin.off("data", onData);
        reject(new Error("Setup cancelled."));
      } else if (character === "\r" || character === "\n") {
        stdin.setRawMode(false);
        stdin.off("data", onData);
        stdout.write("\n");
        resolve(value);
      } else if (character === "\u007f" || character === "\b") value = value.slice(0, -1);
      else if (character >= " ") value += character;
    };
    stdin.on("data", onData);
  });
}

function saveSessionSecret(sessionSecret) {
  const envPath = ".env.local";
  const previous = existsSync(envPath) ? readFileSync(envPath, "utf8") : "";
  let next = previous.replace(/^(?:ADMIN_LOGIN_EMAIL|ADMIN_LOGIN_PASSWORD_HASH)\s*=.*(?:\r?\n|$)/gm, "");
  const line = `AUTH_SESSION_SECRET=${sessionSecret}`;
  const matcher = /^AUTH_SESSION_SECRET\s*=.*$/m;
  next = matcher.test(next) ? next.replace(matcher, line) : `${next}${next && !next.endsWith("\n") ? "\n" : ""}${line}\n`;
  writeFileSync(envPath, next, "utf8");
}

try {
  const prompts = createInterface({ input: stdin, output: stdout });
  const email = (await prompts.question("Admin email: ")).trim().toLowerCase();
  prompts.close();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");

  const password = await askHidden("Admin password (12 characters minimum): ");
  if (password.length < 12) throw new Error("Use a password with at least 12 characters.");
  const confirmation = await askHidden("Confirm password: ");
  const first = Buffer.from(password);
  const second = Buffer.from(confirmation);
  if (first.length !== second.length || !timingSafeEqual(first, second)) throw new Error("The passwords do not match.");

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error("Set MONGODB_URI in .env.local before setting up admin sign-in.");

  const salt = randomBytes(16);
  const passwordHash = `scrypt$${salt.toString("hex")}$${scryptSync(password, salt, 64).toString("hex")}`;
  const sessionSecret = process.env.AUTH_SESSION_SECRET && process.env.AUTH_SESSION_SECRET.length >= 32
    ? process.env.AUTH_SESSION_SECRET
    : randomBytes(48).toString("base64url");

  await mongoose.connect(mongoUri, { bufferCommands: false });
  const admins = mongoose.connection.collection("admin_users");
  await admins.createIndex({ email: 1 }, { unique: true });
  const existingAdmin = await admins.findOne({ role: "admin" });
  const now = new Date();
  if (existingAdmin) {
    await admins.updateOne(
      { _id: existingAdmin._id },
      { $set: { email, passwordHash, role: "admin", isActive: true, updatedAt: now } },
    );
  } else {
    await admins.insertOne({ email, passwordHash, role: "admin", isActive: true, createdAt: now, updatedAt: now });
  }

  saveSessionSecret(sessionSecret);
  console.log("Admin account saved to MongoDB with a scrypt password hash.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Admin setup failed.");
  process.exitCode = 1;
} finally {
  await mongoose.disconnect().catch(() => undefined);
}
