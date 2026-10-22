const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMAIL_MAX = 254;
const NAME_MAX = 40;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;

/*  
 * DOCU: Checks an email address.  
 * @param {string} value - Email as typed  
 * @returns {string} - Error message, or "" when valid  
 *  
 */
function validateEmail(value) {
    const email = value.trim();

    if (!email) {
        return "Enter your email address.";
    }

    if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
        return "Enter a valid email address, like name@example.com.";
    }

    return "";
}

/*  
 * DOCU: Checks a first or last name.  
 * @param {string} value - Name as typed  
 * @param {string} label - Field name used in the message, such as "first name"  
 * @returns {string} - Error message, or "" when valid  
 *  
 */
function validateName(value, label) {
    const name = value.trim();

    if (!name) {
        return `Enter your ${label}.`;
    }

    return name.length > NAME_MAX ? `Use ${NAME_MAX} characters or fewer.` : "";
}

/*  
 * DOCU: Lists the password rules and whether a password meets each one.  
 * @param {string} password - Password as typed  
 * @returns {{id: string, label: string, met: boolean}[]} - Rule results, in display order  
 *  
 */
function getPasswordChecks(password) {
    return [
        { id: "length", label: "At least 8 characters", met: password.length >= PASSWORD_MIN },
        {
            id: "mix",
            label: "At least one letter and one number",
            met: /\p{L}/u.test(password) && /\p{N}/u.test(password)
        }
    ];
}

/*  
 * DOCU: Checks a new password against the length and character rules.  
 * @param {string} value - Password as typed; not trimmed  
 * @returns {string} - Error message, or "" when valid  
 *  
 */
function validateNewPassword(value) {
    if (!value) {
        return "Create a password.";
    }

    if (value.length < PASSWORD_MIN) {
        return "Use at least 8 characters.";
    }

    if (value.length > PASSWORD_MAX) {
        return "Use 72 characters or fewer.";
    }

    return getPasswordChecks(value)[1].met ? "" : "Include at least one letter and one number.";
}

/*  
 * DOCU: Checks that the login password was entered; strength rules apply only when creating one.  
 * @param {string} value - Password as typed  
 * @returns {string} - Error message, or "" when present  
 *  
 */
function validateCurrentPassword(value) {
    return value ? "" : "Enter your password.";
}

/*  
 * DOCU: Checks that the confirmation matches the password.  
 * @param {string} value - Confirmation as typed  
 * @param {string} password - Password to match  
 * @returns {string} - Error message, or "" when they match  
 *  
 */
function validateConfirmPassword(value, password) {
    if (!value) {
        return "Re-enter your password.";
    }

    return value === password ? "" : "Passwords don't match.";
}

export {
    getPasswordChecks,
    validateConfirmPassword,
    validateCurrentPassword,
    validateEmail,
    validateName,
    validateNewPassword
};