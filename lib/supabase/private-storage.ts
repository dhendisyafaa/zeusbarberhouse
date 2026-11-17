import 'server-only';
import { createSupabaseAdminClient } from './admin';

function bytesFromLimit(value: string) {
  const match = /^(\d+(?:\.\d+)?)(B|KB|MB|GB)$/i.exec(value.trim());
  if (!match) throw new Error(`Invalid storage file size limit: ${value}`);
  const units = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3 };
  return Number(match[1]) * units[match[2].toUpperCase() as keyof typeof units];
}

export async function getPrivateStorageBucket(
  bucketName: string,
  {
    fileSizeLimit,
    allowedMimeTypes,
  }: {
    fileSizeLimit: string;
    allowedMimeTypes: string[];
  },
) {
  const storage = createSupabaseAdminClient().storage;
  const existing = await storage.getBucket(bucketName);

  if (existing.error) {
    const created = await storage.createBucket(bucketName, {
      public: false,
      fileSizeLimit,
      allowedMimeTypes,
    });

    if (created.error) {
      const verified = await storage.getBucket(bucketName);
      if (verified.error) throw created.error;
      if (verified.data.public) {
        throw new Error(`Storage bucket "${bucketName}" must be private`);
      }
    }
  } else {
    const expectedLimit = bytesFromLimit(fileSizeLimit);
    const currentMimeTypes = existing.data.allowed_mime_types ?? [];
    const mimeTypesMatch = currentMimeTypes.length === allowedMimeTypes.length &&
      allowedMimeTypes.every((mimeType) => currentMimeTypes.includes(mimeType));
    if (
      existing.data.public ||
      existing.data.file_size_limit !== expectedLimit ||
      !mimeTypesMatch
    ) {
      const updated = await storage.updateBucket(bucketName, {
        public: false,
        fileSizeLimit,
        allowedMimeTypes,
      });
      if (updated.error) throw updated.error;
    }
  }

  return storage.from(bucketName);
}
