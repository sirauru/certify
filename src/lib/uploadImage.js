import supabase from "./supabase";

const BUCKET = "certificate-assets";
const EXTENSIONS = {
    "image/webp": "webp",
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/gif": "gif"
};

/*  
 * DOCU: Uploads a local image to the user's storage folder and returns its public URL.  
 * @param {string} localUrl - blob: or data: URL of the image  
 * @param {string} userId - Id of the signed-in user, used as the folder name  
 * @returns {Promise<string>} - Public URL of the uploaded image  
 * @throws {Error} - Message for unsupported types or failed uploads  
 *  
 */
async function uploadImage(localUrl, userId) {
    let blob;

    try {
        blob = await (await fetch(localUrl)).blob();
    } catch {
        throw new Error("Couldn't read the image. Please choose it again.");
    }

    const extension = EXTENSIONS[blob.type];

    if (!extension) {
        throw new Error("This image type can't be saved. Use PNG, JPG, or WebP.");
    }

    const path = `${userId}/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, blob, {
        contentType: blob.type,
        cacheControl: "31536000"
    });

    if (error) {
        throw new Error("Couldn't upload the image. Please try again.");
    }

    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

export default uploadImage;