/**
 * Reads an uploaded image file and returns a clean Data URL.
 * - SVGs are preserved verbatim as crisp vector data URLs.
 * - Raster images (PNG/JPG/WebP) are scaled down to maxDimension and compressed
 *   so users can upload dozens of custom logos & flyers without exceeding localStorage limits.
 */
export async function processImageUpload(
  file: File,
  maxDimension = 1200,
  quality = 0.86
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (PNG, JPG, WebP, or SVG).');
  }

  // Keep SVG files crisp and untouched
  if (file.type === 'image/svg+xml') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read SVG file.'));
      reader.readAsDataURL(file);
    });
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        const ratio = Math.min(maxDimension / width, maxDimension / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      // Preserve transparency for PNG/WebP
      const outputMime = file.type === 'image/png' ? 'image/png' : 'image/webp';
      try {
        const compressed = canvas.toDataURL(outputMime, quality);
        resolve(compressed);
      } catch {
        resolve(rawDataUrl);
      }
    };
    img.onerror = () => reject(new Error('Unable to process uploaded image.'));
    img.src = rawDataUrl;
  });
}
