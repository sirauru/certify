const PT_PER_CQW = 8.42;

const FONT_OPTIONS = [
    { label: "Template font", value: "" },
    { label: "Playfair Display", value: "\"Playfair Display\", serif" },
    { label: "Cinzel", value: "\"Cinzel\", serif" },
    { label: "Georgia", value: "Georgia, \"Times New Roman\", serif" },
    { label: "Poppins", value: "\"Poppins\", sans-serif" },
    { label: "Inter", value: "\"Inter\", sans-serif" },
    { label: "Dancing Script", value: "\"Dancing Script\", cursive" }
];

const SIZE_OPTIONS = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 60, 72];

const BASE_STYLES = {
    heading: { fontSize: 45, bold: true, usesPrimary: true },
    intro: { fontSize: 15, bold: false, usesPrimary: false },
    recipient: { fontSize: 42, bold: false, usesPrimary: true },
    description: { fontSize: 17, bold: false, usesPrimary: false },
    date: { fontSize: 15, bold: false, usesPrimary: false },
    custom: { fontSize: 20, bold: false, usesPrimary: false },
    signername: { fontSize: 15, bold: true, usesPrimary: false },
    signerrole: { fontSize: 13, bold: false, usesPrimary: false, color: "#475569" }
};

/*  
 * DOCU: Returns an element's default text style for the toolbar.  
 * @param {string} variant - Text variant: heading, intro, recipient, title, description, or date  
 * @param {string} primaryColor - Current primary color, used by variants that follow it  
 * @returns {{fontFamily: string, fontSize: number, bold: boolean, color: string, align: string}} - Default style, with size in points  
 *  
 */
function getTextDefaults(variant, primaryColor) {
    const base = BASE_STYLES[variant] || BASE_STYLES.description;

    return {
        fontFamily: "",
        fontSize: base.fontSize,
        bold: base.bold,
        color: base.color || (base.usesPrimary ? primaryColor : "#111827"),
        align: "center"
    };
}

export { FONT_OPTIONS, PT_PER_CQW, SIZE_OPTIONS, getTextDefaults };