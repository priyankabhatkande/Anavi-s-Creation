import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const adminUserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin"], default: "admin", required: true },
    isActive: { type: Boolean, default: true, required: true },
  },
  { timestamps: true, collection: "admin_users" },
);

export type AdminUserRecord = InferSchemaType<typeof adminUserSchema>;

export const AdminUserModel =
  mongoose.models.AdminUser ?? mongoose.model("AdminUser", adminUserSchema);
