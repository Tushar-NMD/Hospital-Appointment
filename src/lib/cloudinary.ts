import { v2 as cloudinary } from "cloudinary";

function isConfiguredValue(value?: string): value is string {
  return Boolean(value && value.trim() !== "" && !value.trim().startsWith("your_"));
}

export function isCloudinaryConfigured(): boolean {
  return (
    isConfiguredValue(process.env.CLOUDINARY_CLOUD_NAME) &&
    isConfiguredValue(process.env.CLOUDINARY_API_KEY) &&
    isConfiguredValue(process.env.CLOUDINARY_API_SECRET)
  );
}

let warnedUnconfigured = false;

export async function uploadPhoto(
  file: string,
  folder = "medcare/profiles"
): Promise<string> {
  if (!file || !file.startsWith("data:")) {
    return file;
  }

  if (!isCloudinaryConfigured()) {
    if (!warnedUnconfigured) {
      console.warn("Cloudinary is not configured — storing compressed data URL directly");
      warnedUnconfigured = true;
    }
    return file;
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  try {
    const result = await cloudinary.uploader.upload(file, {
      folder,
      transformation: [{ width: 400, height: 400, crop: "fill", quality: "auto" }],
    });
    return result.secure_url;
  } catch (err) {
    console.warn("Cloudinary upload failed — falling back to compressed data URL:", err);
    return file;
  }
}

export { cloudinary };
