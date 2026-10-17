import { Download, Link2, Mail, Plus, Upload } from "lucide-react";
import SignerFields from "./SignerFields";
import placeholders from "../data/placeholders";
import { MAX_SIGNERS } from "../data/initialFormData";
import "./CustomizationForm.css";

const certificateTypes = ["Award", "Diploma", "Achievement"];

function CustomizationForm({
    formData,
    onChange,
    onFileChange,
    onSignerChange,
    onAddSigner,
    onRemoveSigner
}) {
    const handleSubmit = (event) => {
        event.preventDefault();
    };

    const typeOptions = certificateTypes.map((type) => (
        <option key={type} value={type}>{type}</option>
    ));

    const signerCards = formData.signers.map((signer, index) => (
        <SignerFields
            key={signer.id}
            signer={signer}
            index={index}
            canRemove={formData.signers.length > 1}
            onChange={onSignerChange}
            onRemove={onRemoveSigner}
        />
    ));

    return (
        <section className="panel form-panel" aria-label="Customization">
            <h2 className="panel-title">Customization</h2>
            <form className="certificate-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-column">
                        <div className="form-field">
                            <label className="form-label" htmlFor="certificate-type">Certificate Type</label>
                            <select
                                id="certificate-type"
                                name="certificateType"
                                className="form-control"
                                value={formData.certificateType}
                                onChange={onChange}
                            >
                                {typeOptions}
                            </select>
                        </div>
                        <div className="form-field">
                            <label className="form-label" htmlFor="certificate-heading">Certificate Heading</label>
                            <input
                                id="certificate-heading"
                                name="heading"
                                className="form-control"
                                type="text"
                                placeholder={placeholders.heading}
                                value={formData.heading}
                                onChange={onChange}
                            />
                        </div>
                        <div className="form-field">
                            <label className="form-label" htmlFor="certificate-date">Date</label>
                            <input
                                id="certificate-date"
                                name="date"
                                className="form-control"
                                type="date"
                                value={formData.date}
                                onChange={onChange}
                            />
                        </div>
                    </div>
                    <div className="form-column">
                        <div className="form-field">
                            <label className="form-label" htmlFor="recipient-name">Recipient Name</label>
                            <input
                                id="recipient-name"
                                name="recipientName"
                                className="form-control"
                                type="text"
                                placeholder="Jane Doe"
                                value={formData.recipientName}
                                onChange={onChange}
                            />
                        </div>
                        <div className="form-field">
                            <label className="form-label" htmlFor="certificate-title">Certificate Title</label>
                            <input
                                id="certificate-title"
                                name="certificateTitle"
                                className="form-control"
                                type="text"
                                placeholder={placeholders.certificateTitle}
                                value={formData.certificateTitle}
                                onChange={onChange}
                            />
                        </div>
                        <div className="form-field">
                            <label className="form-label" htmlFor="description">Description/Reason</label>
                            <textarea
                                id="description"
                                name="description"
                                className="form-control form-control--textarea"
                                placeholder={placeholders.description}
                                value={formData.description}
                                onChange={onChange}
                            ></textarea>
                        </div>
                    </div>
                </div>

                <h3 className="section-title">Signers</h3>
                <div className="signer-list">{signerCards}</div>
                {formData.signers.length < MAX_SIGNERS && (
                    <button type="button" className="add-signer-button" onClick={onAddSigner}>
                        <Plus size={14} aria-hidden="true" />
                        <span>Add Signer</span>
                    </button>
                )}

                <h3 className="section-title">Colors &amp; Branding</h3>
                <div className="branding-grid">
                    <div className="form-field">
                        <label className="form-label" htmlFor="primary-color">Primary</label>
                        <div className="color-control">
                            <input
                                id="primary-color"
                                name="primaryColor"
                                className="color-input"
                                type="color"
                                value={formData.primaryColor}
                                onChange={onChange}
                            />
                            <span>Color</span>
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="secondary-color">Secondary</label>
                        <div className="color-control">
                            <input
                                id="secondary-color"
                                name="secondaryColor"
                                className="color-input"
                                type="color"
                                value={formData.secondaryColor}
                                onChange={onChange}
                            />
                            <span>Color</span>
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="company-logo">Company Logo</label>
                        <input
                            id="company-logo"
                            name="logo"
                            className="visually-hidden"
                            type="file"
                            accept="image/*"
                            onChange={onFileChange}
                        />
                        <label className="upload-control" htmlFor="company-logo">
                            <Upload size={14} aria-hidden="true" />
                            <span>{formData.logo ? "Change Logo" : "Upload Logo"}</span>
                        </label>
                    </div>
                </div>

                <button type="submit" className="primary-button">Generate Certificate</button>

                <div className="form-actions">
                    <button type="button" className="link-button">
                        <Download size={14} aria-hidden="true" />
                        <span>Download PDF</span>
                    </button>
                    <button type="button" className="link-button">
                        <Mail size={14} aria-hidden="true" />
                        <span>Email to Recipient</span>
                    </button>
                    <button type="button" className="link-button">
                        <Link2 size={14} aria-hidden="true" />
                        <span>Share via Link</span>
                    </button>
                </div>
            </form>
        </section>
    );
}

export default CustomizationForm;