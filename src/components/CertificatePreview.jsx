import CertificateView from "./CertificateView";

function CertificatePreview({ formData, template, elements, certificateRef, showBorder }) {
    return (
        <section className="panel preview-panel" aria-label="Live preview">
            <h2 className="panel-title">Live Preview</h2>
            <CertificateView
                formData={formData}
                template={template}
                elements={elements}
                certificateRef={certificateRef}
                isEditing={false}
                showBorder={showBorder}
            />
        </section>
    );
}

export default CertificatePreview;