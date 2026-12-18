import { OtpVerification } from "@/components/auth/auth-flow";

export default async function VerifyOtpPage({
  searchParams,
}: {
  searchParams: Promise<{ mobile?: string | string[] }>;
}) {
  const params = await searchParams;
  const mobile = Array.isArray(params.mobile) ? params.mobile[0] ?? "" : params.mobile ?? "";

  return <OtpVerification mobile={mobile} />;
}
