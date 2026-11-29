import type { PutObjectCommandInput } from "@aws-sdk/client-s3";

const allowedUploadAcls = new Set(["private", "public-read"]);

/**
 * S3-compatible providers such as Cloudflare R2 manage public access at the
 * bucket/domain level and do not support per-object ACLs. Keep ACLs omitted by
 * default; opt in only when the configured provider requires a canned ACL.
 */
export function getUploadAclOptions(
  configuredAcl: string | undefined,
): Pick<PutObjectCommandInput, "ACL"> {
  const acl = configuredAcl?.trim().toLowerCase();
  if (!acl) return {};
  if (!allowedUploadAcls.has(acl)) {
    throw new Error("STORAGE_UPLOAD_ACL must be either 'private' or 'public-read'.");
  }
  return { ACL: acl as PutObjectCommandInput["ACL"] };
}
