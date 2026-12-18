import "server-only";
import mongoose from "mongoose";
import { getDatabaseEnv } from "@/config/env";
type MongooseCache = { conn:typeof mongoose|null; promise:Promise<typeof mongoose>|null };
declare global { var mongooseCache:MongooseCache|undefined; }
const cache = globalThis.mongooseCache ?? { conn:null, promise:null };
globalThis.mongooseCache = cache;
export async function connectToDatabase():Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    const { MONGODB_URI } = getDatabaseEnv();
    cache.promise = mongoose.connect(MONGODB_URI,{bufferCommands:false}).catch((error:unknown)=>{ cache.promise=null; throw new Error("Unable to connect to MongoDB",{cause:error}); });
  }
  try { cache.conn=await cache.promise; return cache.conn; } catch(error) { cache.promise=null; throw error; }
}
