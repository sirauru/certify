import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

const PDF_WIDTH_MM = 297;
const PDF_HEIGHT_MM = 210;
const TARGET_IMAGE_WIDTH_PX = 2000;

/*  
 * DOCU: Captures certificate elements and exports one per landscape A4 PDF page.  
 * @param {HTMLElement[]} elements - Certificate elements in page order  
 * @returns {Promise<jsPDF>} - The finished PDF, ready to be saved  
 * @throws {Error} - When an element is missing or an image capture fails  
 *  
 */
async function buildCertificatesPdf(elements) {
    if (elements.length === 0 || elements.some((element) => !element)) {
        throw new Error("Certificate preview not found.");
    }

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [PDF_WIDTH_MM, PDF_HEIGHT_MM]
    });

    for (let index = 0; index < elements.length; index += 1) {
        const element = elements[index];
        const imageData = await toPng(element, {
            pixelRatio: TARGET_IMAGE_WIDTH_PX / element.offsetWidth,
            filter: (node) => !(node.classList && node.classList.contains("editor-only"))
        });

        if (index > 0) {
            pdf.addPage([PDF_WIDTH_MM, PDF_HEIGHT_MM], "landscape");
        }

        pdf.addImage(imageData, "PNG", 0, 0, PDF_WIDTH_MM, PDF_HEIGHT_MM);
    }

    return pdf;
}

export default buildCertificatesPdf;