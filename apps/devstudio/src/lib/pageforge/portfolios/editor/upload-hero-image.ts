import { env } from "@internal/config/env";
import { isAllowedHeroImage } from "@internal/pageforge/portfolio/host";
import { createClient } from "@mystudio/services/auth/client";

const heroImageBucket = "profile-hero";

const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

/** Uploads a hero photo under the signed-in user's folder and returns its public URL. */
export async function uploadHeroImage(file: File): Promise<string> {
  const extension = extensions[file.type];
  if (!extension || !isAllowedHeroImage(file)) {
    throw new Error("Use a PNG, JPEG or WebP under 2 MB.");
  }
  const supabase = createClient(env);
  const { data, error: userError } = await supabase.auth.getUser();
  if (userError || !data.user) throw new Error("Sign in again to upload a photo.");
  const path = `${data.user.id}/${crypto.randomUUID()}.${extension}`;
  const storage = supabase.storage.from(heroImageBucket);
  const { error } = await storage.upload(path, file, {
    cacheControl: "3600",
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error("Upload failed. Try again.");
  return storage.getPublicUrl(path).data.publicUrl;
}
