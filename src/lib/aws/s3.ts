import "server-only";
import { PutObjectCommand, S3Client, type S3ClientConfig } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { getServerEnv } from "@/config/env";
let s3Client:S3Client|undefined;
export function getS3Client():S3Client {
  if (s3Client) return s3Client;
  const env=getServerEnv(); const config:S3ClientConfig={region:env.AWS_REGION};
  if(env.AWS_ACCESS_KEY_ID&&env.AWS_SECRET_ACCESS_KEY) config.credentials={accessKeyId:env.AWS_ACCESS_KEY_ID,secretAccessKey:env.AWS_SECRET_ACCESS_KEY};
  s3Client=new S3Client(config); return s3Client;
}
export async function createPresignedUploadUrl(key:string,contentType:string,expiresInSeconds=300):Promise<string> {
  const {AWS_S3_BUCKET}=getServerEnv();
  const command=new PutObjectCommand({Bucket:AWS_S3_BUCKET,Key:key,ContentType:contentType});
  return getSignedUrl(getS3Client(),command,{expiresIn:expiresInSeconds});
}
