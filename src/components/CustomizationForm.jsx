import { Calendar, Download, Link2, Mail, Upload } from "lucide-react";
import "./CustomizationForm.css";

const certificateTypes = ["Award", "Diploma", "Achievement"];

function CustomizationForm() {
    const handleSubmit = (event) => {
        event.preventDefault();
    };

    const typeOptions = certificateTypes.map((type) => (
        <option key={type} value={type}>{type}</option>
    ));

    return (
        <section className="panel form-panel" aria-label="Customization">
            <h2 className="panel-title">Customization</h2>
            <form className="certificate-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-column">
                        <div className="form-field">
                            <label className="form-label" htmlFor="certificate-type">Certificate Type</label>
                            <select id="certificate-type" className="form-control" defaultValue="Award">
                                {typeOptions}
                            </select>
                        </div>
                    </div>
                    <div className="form-column">
                        <div className="form-field">
                            <label className="form-label" htmlFor="recipient-name">Recipient Name</label>
                            <input id="recipient-name" className="form-control" type="text" placeholder="Jane Doe" />
                        </div>
                        <div className="form-field">
                            <label className="form-label" htmlFor="certificate-title">Certificate Title</label>
                            <input
                                id="certificate-title"
                                className="form-control"
                                type="text"
                                defaultValue="Certificate of Achievement"
                            />
                        </div>
                        <div className="form-field">
                            <label className="form-label" htmlFor="description">Description/Reason</label>
                            <textarea
                                id="description"
                                className="form-control form-control--textarea"
                                defaultValue="For successfully completing the Advanced JavaScript Course"
                            ></textarea>
                        </div>
                    </div>
                </div>

                <div className="form-grid">
                    <div className="form-field">
                        <label className="form-label" htmlFor="certificate-date">Date</label>
                        <div className="input-icon-wrap">
                            <Calendar className="input-icon" size={14} aria-hidden="true" />
                            <input
                                id="certificate-date"
                                className="form-control form-control--with-icon"
                                type="text"
                                placeholder="DD/MM/YYYY"
                            />
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="instructor-name">Instructor Name</label>
                        <input id="instructor-name" className="form-control" type="text" placeholder="Instructor Name" />
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="signature-line">Signature Line</label>
                        <input id="signature-line" className="form-control" type="text" placeholder="Instructor Name" />
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="signature-image">Signature Image File</label>
                        <input id="signature-image" className="visually-hidden" type="file" accept="image/*" />
                        <label className="upload-control" htmlFor="signature-image">
                            <Upload size={14} aria-hidden="true" />
                            <span>Upload Image</span>
                        </label>
                    </div>
                </div>

                <h3 className="section-title">Colors &amp; Branding</h3>
                <div className="branding-grid">
                    <div className="form-field">
                        <label className="form-label" htmlFor="primary-color">Primary</label>
                        <div className="color-control">
                            <input id="primary-color" className="color-input" type="color" defaultValue="#5f7080" />
                            <span>Color</span>
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="secondary-color">Secondary</label>
                        <div className="color-control">
                            <input id="secondary-color" className="color-input" type="color" defaultValue="#86d9b4" />
                            <span>Color</span>
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="company-logo">Company Logo</label>
                        <input id="company-logo" className="visually-hidden" type="file" accept="image/*" />
                        <label className="upload-control" htmlFor="company-logo">
                            <Upload size={14} aria-hidden="true" />
                            <span>Upload Logo</span>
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