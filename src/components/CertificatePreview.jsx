import Logo from "./Logo";
import "./CertificatePreview.css";

function CertificatePreview({ certificate }) {
    return (
        <section className="panel preview-panel" aria-label="Real-time preview">
            <h2 className="panel-title">Real-Time Preview</h2>
            <div className="preview-frame">
                <article className="certificate">
                    <div className="certificate-inner">
                        <Logo variant="dark" />
                        <h3 className="certificate-heading">{certificate.heading}</h3>
                        <p className="certificate-intro">{certificate.intro}</p>
                        <p className="certificate-name">{certificate.recipientName}</p>
                        <p className="certificate-title">{certificate.title}</p>
                        <p className="certificate-description">{certificate.description}</p>
                        <footer className="certificate-signatures">
                            <div className="signature-block">
                                <p className="signature-script">{certificate.signatureText}</p>
                                <p className="signature-label">{certificate.instructorLabel}</p>
                            </div>
                            <div className="signature-block">
                                <p className="signature-label">{certificate.signatureLabel}</p>
                            </div>
                        </footer>
                    </div>
                </article>
            </div>
        </section>
    );
}

export default CertificatePreview;