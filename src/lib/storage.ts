/**
 * Upload utility for rendered post images.
 *
 * Supports multiple storage backends via the STORAGE_TYPE env var:
 *   - "s3"        → AWS S3 or S3-compatible (requires @aws-sdk/client-s3)
 *   - "cloudinary" → Cloudinary (requires cloudinary)
 *   - unset / "local" → local filesystem (development only, no extra deps)
 */

import { createHash } from "crypto";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface UploadOptions {
  contentType?: string;
  prefix?: string;
}

export interface UploadResult {
  url: string;
  key: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function sha256(buffer: Buffer): string {
  return createHash("sha256").update(buffer).digest("hex").slice(0, 16);
}

// ---------------------------------------------------------------------------
// S3 Upload (dynamic import with fallback)
// ---------------------------------------------------------------------------

async function uploadToS3(
  buffer: Buffer,
  fileName: string,
  options: UploadOptions,
): Promise<UploadResult> {
  let S3Client: new (config: unknown) => { send: (cmd: unknown) => Promise<unknown> };
  let PutObjectCommand: new (params: unknown) => unknown;

  try {
    // Use a variable so Turbopack does not statically resolve the module at build time.
    // @aws-sdk/client-s3 is an optional dependency, installed only when STORAGE_TYPE=s3.
    const s3ModuleName = "@aws-sdk/client-s3";
    const s3 = await import(s3ModuleName);
    S3Client = s3.S3Client;
    PutObjectCommand = s3.PutObjectCommand;
  } catch {
    throw new Error("@aws-sdk/client-s3 is not installed. Run: npm install @aws-sdk/client-s3");
  }

  const region = process.env.S3_REGION ?? process.env.AWS_REGION ?? "us-east-1";
  const endpoint = process.env.S3_ENDPOINT;
  const accessKeyId = process.env.S3_ACCESS_KEY_ID ?? process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY ?? process.env.AWS_SECRET_ACCESS_KEY;
  const bucket = process.env.S3_BUCKET ?? process.env.AWS_S3_BUCKET;

  if (!accessKeyId || !secretAccessKey) {
    throw new Error(
      "S3 storage requires S3_ACCESS_KEY_ID and S3_SECRET_ACCESS_KEY (or AWS_ equivalents).",
    );
  }
  if (!bucket) throw new Error("S3 storage requires S3_BUCKET env var.");

  const prefix = options.prefix ?? "";
  const key = `${prefix}${fileName}`;

  const client = new S3Client({
    region,
    endpoint: endpoint ?? undefined,
    credentials: { accessKeyId, secretAccessKey },
    forcePathStyle: endpoint ? true : undefined,
  });

  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: buffer,
      ContentType: options.contentType ?? "image/png",
    }),
  );

  const publicUrlBase = process.env.S3_PUBLIC_URL ?? `https://${bucket}.s3.${region}.amazonaws.com`;

  return {
    url: `${publicUrlBase.replace(/\/$/, "")}/${key}`,
    key,
  };
}

// ---------------------------------------------------------------------------
// Cloudinary Upload (dynamic import with fallback)
// ---------------------------------------------------------------------------

async function uploadToCloudinary(
  buffer: Buffer,
  fileName: string,
  options: UploadOptions,
): Promise<UploadResult> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cloudinary: any;

  try {
    cloudinary = await import("cloudinary");
  } catch {
    throw new Error("cloudinary is not installed. Run: npm install cloudinary");
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary storage requires CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
    );
  }

  cloudinary.v2.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });

  const prefix = options.prefix ?? "";
  const key = `${prefix}${fileName}`;
  const publicId = key.replace(/\.[^/.]+$/, ""); // Remove extension for public_id

  const result = await cloudinary.v2.uploader.upload(
    `data:${options.contentType ?? "image/png"};base64,${buffer.toString("base64")}`,
    {
      public_id: publicId,
      folder: "postmark",
      resource_type: "image",
      content_type: options.contentType ?? "image/png",
    },
  );

  if (result.error) {
    throw new Error(`Cloudinary upload failed: ${result.error.message}`);
  }

  return {
    url: result.secure_url,
    key: result.public_id,
  };
}

// ---------------------------------------------------------------------------
// Local / development fallback
// ---------------------------------------------------------------------------

async function uploadToLocal(
  buffer: Buffer,
  fileName: string,
  options: UploadOptions,
): Promise<UploadResult> {
  const prefix = options.prefix ?? "";
  const key = `${prefix}${fileName}`;
  const localDir = process.env.LOCAL_STORAGE_DIR ?? "/tmp/postmark-uploads";
  // turbopackIgnore prevents Turbopack from tracing the whole project via path.join
  const fullPath = path.join(/* turbopackIgnore: true */ localDir, key);

  await mkdir(path.dirname(/* turbopackIgnore: true */ fullPath), { recursive: true });
  await writeFile(fullPath, buffer);

  return { url: `file://${fullPath}`, key };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Upload a buffer to the configured storage backend.
 *
 * Storage backend is selected via the STORAGE_TYPE env var:
 *   - "s3"        → AWS S3 or S3-compatible (MinIO, Backblaze B2, etc.)
 *   - "cloudinary" → Cloudinary
 *   - unset / "local" → local filesystem (development only)
 */
export async function uploadBuffer(
  buffer: Buffer,
  fileName?: string,
  options: UploadOptions = {},
): Promise<UploadResult> {
  const hash = sha256(buffer);
  const finalName = fileName ?? `${hash}.png`;

  const storageType = (process.env.STORAGE_TYPE ?? "local").toLowerCase();

  switch (storageType) {
    case "s3":
      return uploadToS3(buffer, finalName, options);
    case "cloudinary":
      return uploadToCloudinary(buffer, finalName, options);
    default:
      return uploadToLocal(buffer, finalName, options);
  }
}

/**
 * Upload a rendered post image. Provides an opinionated prefix and naming.
 */
export async function uploadPostImage(
  buffer: Buffer,
  userId: string,
  brandId: string,
  eventId: string,
): Promise<UploadResult> {
  const hash = sha256(buffer);
  const fileName = `${userId}/${brandId}/${eventId}-${hash}.png`;
  return uploadBuffer(buffer, fileName, { prefix: "posts/", contentType: "image/png" });
}
