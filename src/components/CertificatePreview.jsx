import Logo from "./Logo";
import formatDate from "../utils/formatDate";
import placeholders from "../data/placeholders";
import "./CertificatePreview.css";

const introByType = {
    Award: "This certificate is presented to",
    Diploma: "This diploma is awarded to",
    Achievement: "In recognition of the achievement of"
};

function CertificatePreview({ formData, template }) {
    const certificateStyle = {
        "--cert-primary": formData.primaryColor,
        "--cert-secondary": formData.secondaryColor
    };

    const logoElement = formData.logo
        ? <img className="certificate-logo" src={formData.logo} alt="Company logo" />
        : <Logo variant="dark" />;

    const formattedDate = formatDate(formData.date);

    const signerBlocks = formData.signers.map((signer) => {
        const signatureElement = signer.signatureImage
            ? <img className="signature-image" src={signer.signatureImage} alt={`Signature of ${signer.name || "signer"}`} />
            : <div className="signature-space"></div>;

        return (
            <div key={signer.id} className="signature-block">
                {signatureElement}
                <p className="signature-name">{signer.name || placeholders.signerName}</p>
                <p className="signature-role">{signer.role || placeholders.signerRole}</p>
            </div>
        );
    });

    return (
        <section className="panel preview-panel" aria-label="Real-time preview">
            <h2 className="panel-title">Real-Time Preview</h2>
            <div className="preview-frame">
                <article className="certificate" style={certificateStyle} data-template={template.id}>
                    <div className="certificate-inner">
                        {logoElement}
                        <h3 className="certificate-heading">{formData.heading || placeholders.heading}</h3>
                        <p className="certificate-intro">{introByType[formData.certificateType]}</p>
                        <p className="certificate-name">{formData.recipientName || placeholders.recipientName}</p>
                        <p className="certificate-title">{formData.certificateTitle || placeholders.certificateTitle}</p>
                        <p className="certificate-description">{formData.description || placeholders.description}</p>
                        {formattedDate && <p className="certificate-date">{formattedDate}</p>}
                        <footer className="certificate-signatures">{signerBlocks}</footer>
                    </div>
                </article>
            </div>
        </section>
    );
}

export default CertificatePreview;