const MAX_IMAGE_DIMENSION = 2400;
const IMAGE_QUALITY = 0.82;

function readImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gambar tidak dapat diproses untuk kompresi.'));
    };
    image.src = url;
  });
}

export async function compressImageBeforeUpload(file: File) {
  const image = await readImage(file);
  const scale = Math.min(
    1,
    MAX_IMAGE_DIMENSION / image.naturalWidth,
    MAX_IMAGE_DIMENSION / image.naturalHeight,
  );
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Browser tidak mendukung kompresi gambar.');
  context.drawImage(image, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/webp', IMAGE_QUALITY),
  );
  if (!blob) throw new Error('Gambar gagal dikompres.');

  const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
  return new File([blob], `${baseName}.webp`, {
    type: 'image/webp',
    lastModified: file.lastModified,
  });
}
