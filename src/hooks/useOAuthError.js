import { useEffect, useState } from "react";

/*  
 * DOCU: Reads an error that Supabase adds to the address after a failed social login.  
 * @returns {string} - Message safe to show, or "" when there is none  
 *  
 */
function readOAuthError() {
    const query = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const code = query.get("error") || hash.get("error");

    if (!code) {
        return "";
    }

    return code === "access_denied"
        ? "Google sign-in was cancelled."
        : "Google sign-in failed. Please try again.";
}

/*  
 * DOCU: Returns the social login error from the page address and removes it from the address bar.  
 * @returns {string} - Message safe to show, or "" when there is none  
 *  
 */
function useOAuthError() {
    const [message] = useState(readOAuthError);

    useEffect(() => {
        if (message) {
            window.history.replaceState(null, "", window.location.pathname);
        }
    }, [message]);

    return message;
}

export default useOAuthError;