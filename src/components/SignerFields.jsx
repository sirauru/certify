import { useState } from "react";
import { PenLine, Trash2, Upload, X } from "lucide-react";
import SignaturePad from "./SignaturePad";
import placeholders from "../data/placeholders";

function SignerFields({ signer, index, canRemove, onChange, onRemove }) {
    const [isPadOpen, setIsPadOpen] = useState(false);
    const fieldId = `signer-${signer.id}`;

    const handleFileChange = (event) => {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        onChange(signer.id, "signatureImage", URL.createObjectURL(file));
        event.target.value = "";
    };

    const handleSignatureSave = (dataUrl) => {
        onChange(signer.id, "signatureImage", dataUrl);
        setIsPadOpen(false);
    };

    return (
        <div className="signer-card" role="group" aria-label={`Signer ${index + 1}`}>
            <div className="signer-header">
                <h4 className="signer-title">Signer {index + 1}</h4>
                {canRemove && (
                    <button
                        type="button"
                        className="signer-remove"
                        onClick={() => onRemove(signer.id)}
                        aria-label={`Remove signer ${index + 1}`}
                    >
                        <X size={14} aria-hidden="true" />
                    </button>
                )}
            </div>

            <div className="form-grid">
                <div className="form-field">
                    <label className="form-label" htmlFor={`${fieldId}-name`}>Signer's Name</label>
                    <input
                        id={`${fieldId}-name`}
                        className="form-control"
                        type="text"
                        placeholder={placeholders.signerName}
                        value={signer.name}
                        onChange={(event) => onChange(signer.id, "name", event.target.value)}
                    />
                </div>
                <div className="form-field">
                    <label className="form-label" htmlFor={`${fieldId}-role`}>Role / Title</label>
                    <input
                        id={`${fieldId}-role`}
                        className="form-control"
                        type="text"
                        placeholder={placeholders.signerRole}
                        value={signer.role}
                        onChange={(event) => onChange(signer.id, "role", event.target.value)}
                    />
                </div>
            </div>

            <div className="form-field">
                <span className="form-label" id={`${fieldId}-signature`}>Signature</span>
                <input
                    id={`${fieldId}-file`}
                    className="visually-hidden"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                />
                <div className="signature-actions" role="group" aria-labelledby={`${fieldId}-signature`}>
                    <label className="upload-control" htmlFor={`${fieldId}-file`}>
                        <Upload size={14} aria-hidden="true" />
                        <span>Upload</span>
                    </label>
                    <button type="button" className="upload-control" onClick={() => setIsPadOpen(true)}>
                        <PenLine size={14} aria-hidden="true" />
                        <span>Draw</span>
                    </button>
                    {signer.signatureImage && (
                        <button
                            type="button"
                            className="upload-control upload-control--icon"
                            onClick={() => onChange(signer.id, "signatureImage", "")}
                            aria-label={`Remove signature of signer ${index + 1}`}
                        >
                            <Trash2 size={14} aria-hidden="true" />
                        </button>
                    )}
                </div>
            </div>

            {isPadOpen && (
                <SignaturePad
                    onSave={handleSignatureSave}
                    onClose={() => setIsPadOpen(false)}
                />
            )}
        </div>
    );
}

export default SignerFields;