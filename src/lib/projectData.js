import templates from "../data/templates";
import { createPage } from "../data/pages";

const LOCAL_URL_PATTERN = /^(blob:|data:)/;

/*  
 * DOCU: Returns the saved part of a page, without ids or template.  
 * @param {object} page - Page from the editor  
 * @returns {object} - JSON data stored in certificates.data  
 *  
 */
function serializePage(page) {
    return {
        formData: page.formData,
        layoutOverrides: page.layoutOverrides,
        layerOrder: page.layerOrder,
        isBorderVisible: page.isBorderVisible,
        customElements: page.customElements,
        customCounts: page.customCounts
    };
}

/*  
 * DOCU: Builds a string that changes whenever saved content changes, used to detect unsaved edits.  
 * @param {object[]} pages - Pages in order  
 * @param {string} projectName - Project name as typed  
 * @returns {string} - Comparison key  
 *  
 */
function getContentKey(pages, projectName) {
    return JSON.stringify({
        name: projectName,
        pages: pages.map((page) => ({ templateId: page.templateId, data: serializePage(page) }))
    });
}

/*  
 * DOCU: Rebuilds an editor page from a certificates row; missing fields fall back to defaults.  
 * @param {{id: string, template_id: string, data: object}} row - Row from certificates  
 * @param {number} index - Position in the project, used for the page id  
 * @returns {object} - Editor page with dbId set to the row id  
 *  
 */
function pageFromRow(row, index) {
    const template = templates.find((item) => item.id === row.template_id) || templates[0];
    const base = createPage(index + 1, template);
    const data = row.data || {};

    return {
        ...base,
        ...data,
        id: index + 1,
        dbId: row.id,
        verifyCode: row.verify_code || base.verifyCode,
        templateId: template.id,
        formData: { ...base.formData, ...data.formData }
    };
}

function isLocalUrl(value) {
    return typeof value === "string" && LOCAL_URL_PATTERN.test(value);
}

/*  
 * DOCU: Lists local image URLs (blob: or data:) used by any page.  
 * @param {object[]} pages - Pages to scan  
 * @returns {string[]} - Unique local URLs  
 *  
 */
function collectLocalUrls(pages) {
    const urls = new Set();

    pages.forEach((page) => {
        if (isLocalUrl(page.formData.logo)) {
            urls.add(page.formData.logo);
        }

        page.formData.signers.forEach((signer) => {
            if (isLocalUrl(signer.signatureImage)) {
                urls.add(signer.signatureImage);
            }
        });

        page.customElements.forEach((element) => {
            if (element.type === "image" && isLocalUrl(element.src)) {
                urls.add(element.src);
            }
        });
    });

    return [...urls];
}

/*  
 * DOCU: Swaps local image URLs in a page for their uploaded URLs.  
 * @param {object} page - Page to update  
 * @param {Map<string, string>} urlMap - Local URL to public URL  
 * @returns {object} - Page with swapped URLs  
 *  
 */
function replaceUrls(page, urlMap) {
    const swap = (value) => urlMap.get(value) || value;

    return {
        ...page,
        formData: {
            ...page.formData,
            logo: swap(page.formData.logo),
            signers: page.formData.signers.map((signer) => ({
                ...signer,
                signatureImage: swap(signer.signatureImage)
            }))
        },
        customElements: page.customElements.map((element) => (
            element.type === "image" ? { ...element, src: swap(element.src) } : element
        ))
    };
}

/*  
 * DOCU: Makes a page loaded for public viewing safe: images must come from this project's storage, and layout fields must have the expected shape.  
 * @param {object} page - Page rebuilt from a certificates row  
 * @returns {object} - Page with other images removed and bad fields replaced by defaults  
 *  
 */
function sanitizePublicPage(page) {
    const base = String(import.meta.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
    const prefix = `${base}/storage/v1/object/public/certificate-assets/`;
    const keep = (value) => (typeof value === "string" && value.startsWith(prefix) ? value : "");
    const signers = Array.isArray(page.formData.signers) ? page.formData.signers : [];
    const customElements = Array.isArray(page.customElements) ? page.customElements : [];

    return {
        ...page,
        layoutOverrides: page.layoutOverrides && typeof page.layoutOverrides === "object" ? page.layoutOverrides : {},
        layerOrder: Array.isArray(page.layerOrder) ? page.layerOrder : [],
        formData: {
            ...page.formData,
            logo: keep(page.formData.logo),
            signers: signers.map((signer) => ({ ...signer, signatureImage: keep(signer.signatureImage) }))
        },
        customElements: customElements.map((element) => (
            element.type === "image" ? { ...element, src: keep(element.src) } : element
        ))
    };
}

export { collectLocalUrls, getContentKey, pageFromRow, replaceUrls, sanitizePublicPage, serializePage };