const SIGNER_X_BY_COUNT = {
    1: [8],
    2: [8, 66],
    3: [8, 37, 66]
};

/*  
 * DOCU: Builds the list of certificate elements with positions in percent of the certificate size.  
 * The date element is left out while the date field is empty.  
 * @param {object} formData - Current form values, used for the date and the signer list  
 * @returns {Array<object>} - Elements in layer order, each with id, type, label, x, y, and w  
 *  
 */
function getDefaultElements(formData) {
    const elements = [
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
        elements.push({
            id: `signer-${signer.id}`,
            type: "signer",
            signerId: signer.id,
            label: `Signer ${index + 1}`,
            x: signerX[index],
            y: 74,
            w: 26
        });
    });

    return elements;
}

export default getDefaultElements;