import { api } from './api-client';
import type { UUID } from '../../types/api';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export async function uploadMediaFile(file: File, onProgress?: (ratio: number) => void): Promise<UUID> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Choose a JPEG, PNG, or WebP image.');
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Images must be 10 MB or smaller.');
  }

  const upload = await api.media.initiateUpload({
    filename: file.name,
    mime_type: file.type,
    size_bytes: file.size,
  });
  if (upload.chunk_size <= 0) throw new Error('The server returned an invalid upload chunk size.');

  for (let start = 0; start < file.size; start += upload.chunk_size) {
    const end = Math.min(start + upload.chunk_size, file.size);
    await api.media.uploadChunk(upload.upload_id, file.slice(start, end), start, end - 1, file.size);
    onProgress?.(end / file.size);
  }

  const completed = await api.media.completeUpload(upload.upload_id);
  return completed.media_id;
}
