import { useState } from "react";

/*  
 * DOCU: Tracks form values, touched fields, and inline errors.  
 * An error shows once its field is touched or after a submit attempt. A server error clears when its field changes.  
 * @param {object} initialValues - Starting value for each field; also sets the field order for focusing  
 * @param {function(object): object} validate - Returns a message per field name, "" for valid fields  
 * @returns {{values: object, errors: object, handleChange: function, handleBlur: function, validateAll: function, setServerError: function}} - Form state and helpers  
 *  
 */
function useFormValidation(initialValues, validate) {
    const [values, setValues] = useState(initialValues);
    const [touched, setTouched] = useState({});
    const [serverErrors, setServerErrors] = useState({});
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const rules = validate(values);
    const errors = {};

    Object.keys(initialValues).forEach((name) => {
        const message = rules[name] || serverErrors[name];

        if (message && (touched[name] || hasSubmitted || serverErrors[name])) {
            errors[name] = message;
        }
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setValues((previous) => ({ ...previous, [name]: value }));
        setServerErrors((previous) => (previous[name] ? { ...previous, [name]: "" } : previous));
    };

    const handleBlur = (event) => {
        const { name } = event.target;

        setTouched((previous) => ({ ...previous, [name]: true }));
    };

    /*  
     * DOCU: Marks the form as submitted, focuses the first invalid field, and reports validity.  
     * @param {HTMLFormElement} formElement - Form to look the field up in  
     * @returns {boolean} - True when every field is valid  
     *  
     */
    const validateAll = (formElement) => {
        const firstInvalid = Object.keys(initialValues).find((name) => rules[name]);

        setHasSubmitted(true);

        if (firstInvalid && formElement.elements[firstInvalid]) {
            formElement.elements[firstInvalid].focus();
        }

        return !firstInvalid;
    };

    const setServerError = (name, message) => {
        setServerErrors((previous) => ({ ...previous, [name]: message }));
    };

    return { values, errors, handleChange, handleBlur, validateAll, setServerError };
}

export default useFormValidation;