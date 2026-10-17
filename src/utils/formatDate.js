/*  
 * DOCU: Converts the date input value to DD/MM/YYYY format.  
 * @param {string} isoDate - Date in YYYY-MM-DD format, or an empty string  
 * @returns {string} - Date in DD/MM/YYYY format, or an empty string when no date is given  
 *  
 */
function formatDate(isoDate) {
    if (!isoDate) {
        return "";
    }

    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
}

export default formatDate;