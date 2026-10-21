const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_SIDE_PX = { logo: 1200, image: 1200, signature: 800 };
const WEBP_QUALITY = 0.85;

/*  
 * DOCU: Validates, resizes, and re-encodes an uploaded image as WebP. Smaller originals remain unchanged; SVG is rejected. 
 * @param {File} file - Chosen image  
 * @param {string} kind - "logo", "signature", or "image"; sets the maximum side in pixels  
 * @returns {Promise<string>} - Object URL of the image  
 * @throws {Error} - Message for invalid, oversized, or unreadable files  
 *  
 */
async function compressImage(file, kind) {
    if (!file.type.startsWith("image/")) {
        throw new Error("Please choose an image file (PNG, JPG, or WebP).");
    }

    if (file.size > MAX_FILE_BYTES) {
        throw new Error("That image is larger than 10 MB. Please choose a smaller one.");
    }

    if (file.type === "image/svg+xml") {
        throw new Error("SVG images aren't supported. Use PNG, JPG, or WebP.");
    }

    let bitmap;

    try {
        bitmap = await createImageBitmap(file);
    } catch {
        throw new Error("Couldn't read that image. Try a PNG or JPG.");
    }

    const maxSide = MAX_SIDE_PX[kind] || MAX_SIDE_PX.image;
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");

    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/webp", WEBP_QUALITY);
    });

    if (!blob || (scale === 1 && blob.size >= file.size)) {
        return URL.createObjectURL(file);
    }

    return URL.createObjectURL(blob);
}

export default compressImage;