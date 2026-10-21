import { useEffect, useRef } from "react";
import CertificateView from "./CertificateView";
import getPageElements from "../utils/pageElements";
import buildCertificatesPdf from "../utils/exportPdf";
import templates from "../data/templates";
import "./ExportStage.css";

/*  
 * DOCU: Renders export pages off-screen, creates and saves a PDF, then reports completion.  
 * @param {{pages: object[], fileName: string, options: object}} job - Pages to export, file name, and PDF image options
 * @param {function(string): void} onDone - Called with "" on success or an error message on failure  
 *  
 */
function ExportStage({ job, onDone }) {
    const nodesRef = useRef({});

    useEffect(() => {
        let isCancelled = false;

        const run = async () => {
            try {
                await document.fonts.ready;
                await new Promise((resolve) => {
                    requestAnimationFrame(() => requestAnimationFrame(resolve));
                });

                const pdf = await buildCertificatesPdf(
                    job.pages.map((page) => nodesRef.current[page.id]),
                    job.options
                );

                if (!isCancelled) {
                    pdf.save(job.fileName);
                    onDone("");
                }
            } catch (error) {
                console.error(error);

                if (!isCancelled) {
                    onDone("Could not create the PDF. Please try again.");
                }
            }
        };

        run();

        return () => {
            isCancelled = true;
        };
    }, [job, onDone]);

    const slots = job.pages.map((page) => (
        <div key={page.id} className="export-slot">
            <CertificateView
                formData={page.formData}
                template={templates.find((template) => template.id === page.templateId)}
                elements={getPageElements(page)}
                certificateRef={(node) => {
                    nodesRef.current[page.id] = node;
                }}
                isEditing={false}
                showBorder={page.isBorderVisible}
                verifyCode={page.verifyCode}
            />
        </div>
    ));

    return <div className="export-stage" aria-hidden="true">{slots}</div>;
}

export default ExportStage;