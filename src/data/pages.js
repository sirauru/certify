import initialFormData from "./initialFormData";

const MAX_PAGES = 20;

/*  
 * DOCU: Creates a blank page with the template's default type, heading, and colors.  
 * @param {number} id - Unique page id  
 * @param {object} template - Template the page starts with  
 * @returns {object} - Page with its own form data, layout changes, layer order, border state, and added elements  
 *  
 */
function createPage(id, template) {
    return {
        id,
        templateId: template.id,
        formData: {
            ...initialFormData,
            certificateType: template.certificateType,
            heading: template.heading,
            primaryColor: template.primary,
            secondaryColor: template.accent,
            signers: initialFormData.signers.map((signer) => ({ ...signer }))
        },
        layoutOverrides: {},
        layerOrder: [],
        isBorderVisible: true,
        customElements: [],
        customCounts: {}
    };
}

/*  
 * DOCU: Copies page data without sharing mutable references.  
 * @param {object} source - Page to copy  
 * @param {number} id - Unique id for the copy  
 * @returns {object} - Copy of the page with the new id  
 *  
 */
function duplicatePage(source, id) {
    return {
        ...source,
        id,
        formData: {
            ...source.formData,
            signers: source.formData.signers.map((signer) => ({ ...signer }))
        },
        layoutOverrides: structuredClone(source.layoutOverrides),
        layerOrder: [...source.layerOrder],
        customElements: source.customElements.map((element) => ({ ...element })),
        customCounts: { ...source.customCounts }
    };
}

export { MAX_PAGES, createPage, duplicatePage };