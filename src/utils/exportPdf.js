import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

const PDF_WIDTH_MM = 297;
const TARGET_IMAGE_WIDTH_PX = 2000;

/*  
 * DOCU: Captures the certificate element as an image and saves it as a PDF that matches its aspect ratio.  
 * @param {HTMLElement} element - The certificate element shown in the preview  
 * @param {string} fileName - Name of the downloaded file, including .pdf  
 * @throws {Error} - When the element is missing or the image capture fails  
 *  
 */
async function exportCertificatePdf(element, fileName) {
    if (!element) {
        throw new Error("Certificate preview not found.");
    }

    await document.fonts.ready;

    const imageData = await toPng(element, {
        pixelRatio: TARGET_IMAGE_WIDTH_PX / element.offsetWidth,
        filter: (node) => !(node.classList && node.classList.contains("editor-only"))
    });
    const pdfHeight = PDF_WIDTH_MM * (element.offsetHeight / element.offsetWidth);

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [PDF_WIDTH_MM, pdfHeight]
    });

    pdf.addImage(imageData, "PNG", 0, 0, PDF_WIDTH_MM, pdfHeight);
    pdf.save(fileName);
}

export default exportCertificatePdf;