/** Security helpers shared by client-side website-builder inputs. */
export function isSafeCanvaUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "www.canva.com" || url.hostname.endsWith(".canva.com"));
  } catch {
    return false;
  }
}

/** Only raster image data URLs are accepted; SVG is deliberately excluded. */
export function isSafeImageDataUrl(value: string) {
  return /^data:image\/(?:avif|jpeg|png|webp);base64,[a-z0-9+/=\s]+$/i.test(value);
}
