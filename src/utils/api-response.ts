import { NextResponse } from "next/server";
import type { ApiError,ApiSuccess } from "@/types/api";
export function apiSuccess<T>(data:T,message="Request successful",status=200) { const body:ApiSuccess<T>={success:true,message,data}; return NextResponse.json(body,{status}); }
export function apiError(code:string,message:string,status=500,details?:unknown[]) { const body:ApiError={success:false,error:{code,message,...(details?{details}:{})}}; return NextResponse.json(body,{status}); }
