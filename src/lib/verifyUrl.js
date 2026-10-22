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

/*  
 * DOCU: Checks whether a link points at this computer or a home network, where other people can't open it.  
 * @param {string} url - Full link  
 * @returns {boolean} - True for localhost and private network addresses  
 *  
 */
function isLocalLink(url) {
    try {
        return /^(localhost$|127\.|10\.|192\.168\.)/.test(new URL(url).hostname);
    } catch {
        return false;
    }
}

export { isLocalLink };
export default getVerifyUrl;