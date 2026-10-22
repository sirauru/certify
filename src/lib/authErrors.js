/*  
 * DOCU: Turns a Supabase auth error into a message for the user.  
 * @param {object} error - Error returned by a Supabase auth call  
 * @returns {string} - Message that is safe to show  
 *  
 */
function getAuthErrorMessage(error) {
    if (error.name === "AuthRetryableFetchError") {
        return "Couldn't reach the server. Check your connection and try again.";
    }

    switch (error.code) {
        case "invalid_credentials":
            return "Incorrect email or password.";
        case "email_not_confirmed":
            return "Confirm your email first. Check your inbox for the link.";
        case "over_request_rate_limit":
        case "over_email_send_rate_limit":
            return "Too many attempts. Please wait a few minutes and try again.";
        default:
            return error.status === 429
                ? "Too many attempts. Please wait a few minutes and try again."
                : "Something went wrong. Please try again.";
    }
}

export default getAuthErrorMessage;