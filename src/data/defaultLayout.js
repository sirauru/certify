import getTemplateDecor from "./templateDecor";

const BORDER_ID = "border";

const SIGNER_X_BY_COUNT = {
    1: [8],
    2: [8, 66],
    3: [8, 37, 66]
};

/*  
 * DOCU: Builds certificate elements with positions relative to certificate size.  
 * The date is left out while the date field is empty, and each signer becomes four elements: signature, line, name, and role.  
 * @param {object} formData - Current form values, used for the date, the signer list, and the line color
 * @param {string} templateId - Template whose corner artwork is added behind the other elements  
 * @returns {Array<object>} - Elements in layer order, each with id, type, label, x, y, and w  
 *  
 */
function getDefaultElements(formData, templateId) {
    const elements = [
        ...getTemplateDecor(templateId),
        { id: "logo", type: "logo", label: "Logo", x: 35, y: 8, w: 30 },
        { id: "heading", type: "text", variant: "heading", field: "heading", label: "Heading", x: 10, y: 17, w: 80 },
        { id: "intro", type: "text", variant: "intro", field: "intro", label: "Intro", x: 10, y: 30.5, w: 80 },
        { id: "recipient", type: "text", variant: "recipient", field: "recipientName", label: "Recipient", x: 10, y: 35.5, w: 80 },
        { id: "description", type: "text", variant: "description", field: "description", label: "Body", x: 15, y: 50, w: 70 }
    ];

    if (formData.date) {
        elements.push({ id: "date", type: "text", variant: "date", field: "date", label: "Date", x: 35, y: 67, w: 30 });
    }

    const signerX = SIGNER_X_BY_COUNT[formData.signers.length] || SIGNER_X_BY_COUNT[3];

    formData.signers.forEach((signer, index) => {
        const number = index + 1;
        const x = signerX[index];

        elements.push(
            {
                id: `signer-${signer.id}-signature`,
                type: "signature",
                signerId: signer.id,
                label: `Signer ${number} Signature`,
                x,
                y: 74,
                w: 26
            },
            {
                id: `signer-${signer.id}-line`,
                type: "shape",
                shape: "line",
                fill: formData.secondaryColor,
                label: `Signer ${number} Line`,
                x,
                y: 83.2,
                w: 26,
                h: 0.3
            },
            {
                id: `signer-${signer.id}-name`,
                type: "text",
                variant: "signername",
                field: "signerName",
                signerId: signer.id,
                label: `Signer ${number} Name`,
                x,
                y: 83.8,
                w: 26
            },
            {
                id: `signer-${signer.id}-role`,
                type: "text",
                variant: "signerrole",
                field: "signerRole",
                signerId: signer.id,
                label: `Signer ${number} Role`,
                x,
                y: 86.9,
                w: 26
            }
        );
    });

    return elements;
}

export { BORDER_ID };
export default getDefaultElements;