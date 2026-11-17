import 'server-only';
import sharp from 'sharp';

const MAX_IMAGE_DIMENSION = 2400;
const IMAGE_QUALITY = 82;

export async function compressImageForStorage(bytes: Uint8Array) {
  return sharp(bytes, { failOn: 'error' })
    .rotate()
    .resize({
      width: MAX_IMAGE_DIMENSION,
      height: MAX_IMAGE_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: IMAGE_QUALITY })
    .toBuffer();
}
