const KEY = "certify-auth-redirect";

/*  
 * DOCU: Checks that a path stays inside the app and is not an auth page.  
 * @param {string|null} path - Stored path  
 * @returns {boolean} - True when it is a safe in-app destination  
 *  
 */
function isSafePath(path) {
    return typeof path === "string"
        && path.startsWith("/")
        && !path.startsWith("//")
        && !path.startsWith("/login")
        && !path.startsWith("/signup");
}

function rememberDestination(path) {
    try {
        sessionStorage.setItem(KEY, path);
    } catch {
        return;
    }
}

/*  
 * DOCU: Reads the remembered destination without removing it.  
 * @returns {string} - Stored in-app path, or "/editor" when none is stored
 *  
 */
function peekDestination() {
    try {
        const path = sessionStorage.getItem(KEY);

        return isSafePath(path) ? path : "/editor";
    } catch {
        return "/editor";
    }
}

function clearDestination() {
    try {
        sessionStorage.removeItem(KEY);
    } catch {
        return;
    }
}

export { clearDestination, peekDestination, rememberDestination };