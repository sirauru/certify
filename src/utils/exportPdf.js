const PDF_WIDTH_MM = 297;
const PDF_HEIGHT_MM = 210;
const JPEG_QUALITY = 0.92;

/*  
 * DOCU: Captures each certificate element as an image and puts them in one landscape A4 PDF, one page each.  
 * @param {HTMLElement[]} elements - Certificate elements in page order  
 * @param {{width?: number, format?: string}} options - Image width in pixels (default 2000) and "png" or "jpeg" (default "png")  
 * @returns {Promise<jsPDF>} - The finished PDF, ready to be saved  
 * @throws {Error} - When an element is missing or an image capture fails  
 *  
 */
async function buildCertificatesPdf(elements, { width = 2000, format = "png" } = {}) {
    if (elements.length === 0 || elements.some((element) => !element)) {
        throw new Error("Certificate preview not found.");
    }

    const [{ toJpeg, toPng }, { jsPDF }] = await Promise.all([import("html-to-image"), import("jspdf")]);
    const isJpeg = format === "jpeg";
    const capture = isJpeg ? toJpeg : toPng;
    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [PDF_WIDTH_MM, PDF_HEIGHT_MM]
    });

    await capture(elements[0], {
        pixelRatio: 0.1,
        filter: (node) => !(node.classList && node.classList.contains("editor-only"))
    });

    for (let index = 0; index < elements.length; index += 1) {
        const element = elements[index];
        const imageData = await capture(element, {
            pixelRatio: width / element.offsetWidth,
            filter: (node) => !(node.classList && node.classList.contains("editor-only")),
            ...(isJpeg ? { quality: JPEG_QUALITY, backgroundColor: "#ffffff" } : {})
        });

        if (index > 0) {
            pdf.addPage([PDF_WIDTH_MM, PDF_HEIGHT_MM], "landscape");
        }

        pdf.addImage(imageData, isJpeg ? "JPEG" : "PNG", 0, 0, PDF_WIDTH_MM, PDF_HEIGHT_MM);
    }

    return pdf;
}

export default buildCertificatesPdf;