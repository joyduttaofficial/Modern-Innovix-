/**
 * Compresses an uploaded image into a small data URL that fits inside a
 * Firestore document.
 *
 * Images are stored inline in Firestore, and a Firestore document can hold
 * at most 1 MiB in total. Mac screenshots are PNGs; kept as PNG they are often
 * 600 KB - 1.5 MB each, which made saves fail. So photos are re-encoded as
 * JPEG (or WebP when the image has transparency, e.g. logos), and quality and
 * size are stepped down until the result is under `maxChars`.
 */

export const IMAGE_LIMITS = {
  cover: 220_000,    // project / blog cover
  gallery: 90_000,   // each gallery photo
  logo: 80_000,
  portrait: 150_000, // founder / studio photos
} as const;

const loadImage = (file: File): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Could not read "${file.name}" as an image.`));
    };
    img.src = url;
  });

const hasTransparency = (ctx: CanvasRenderingContext2D, w: number, h: number): boolean => {
  try {
    const data = ctx.getImageData(0, 0, w, h).data;
    for (let i = 3; i < data.length; i += 4 * 7) {
      if (data[i] < 250) return true;
    }
  } catch {
    // Tainted canvas or similar: assume opaque.
  }
  return false;
};

export const compressImageFile = async (
  file: File,
  maxWidth: number = 1000,
  maxHeight: number = 1000,
  quality: number = 0.8,
  maxChars: number = IMAGE_LIMITS.cover
): Promise<string> => {
  if (!file.type.startsWith('image/')) {
    throw new Error(`"${file.name}" is not an image file.`);
  }
  const img = await loadImage(file);

  let scale = Math.min(1, maxWidth / img.width, maxHeight / img.height);
  let q = quality;
  let best = '';

  for (let attempt = 0; attempt < 12; attempt++) {
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('This browser cannot process images.');

    ctx.drawImage(img, 0, 0, width, height);
    const transparent = file.type !== 'image/jpeg' && hasTransparency(ctx, width, height);

    let dataUrl = '';
    if (transparent) {
      // Safari may not encode WebP and returns PNG instead; the size loop still applies.
      dataUrl = canvas.toDataURL('image/webp', q);
    } else {
      // Paint a white background behind the image so it encodes cleanly as JPEG.
      ctx.globalCompositeOperation = 'destination-over';
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      dataUrl = canvas.toDataURL('image/jpeg', q);
    }

    if (!best || dataUrl.length < best.length) best = dataUrl;
    if (dataUrl.length <= maxChars) return dataUrl;

    // Too big: lower quality first, then shrink the dimensions.
    if (q > 0.5) q = Math.max(0.5, q - 0.12);
    else scale *= 0.8;
  }

  if (best.length <= maxChars * 1.1) return best;
  throw new Error(`"${file.name}" is too large even after compression. Please use a smaller image.`);
};
