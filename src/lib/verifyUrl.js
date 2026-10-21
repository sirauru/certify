/*  
 * DOCU: Builds the public verify link for a certificate code.  
 * Uses VITE_PUBLIC_SITE_URL when set, otherwise the current site address.  
 * @param {string} code - 16-character verify code  
 * @returns {string} - Full verify URL  
 *  
 */
function getVerifyUrl(code) {
    const base = (import.meta.env.VITE_PUBLIC_SITE_URL || window.location.origin).replace(/\/+$/, "");

    return `${base}/verify/${code}`;
}

export default getVerifyUrl;