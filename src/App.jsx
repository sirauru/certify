import { useState } from "react";
import Header from "./components/Header";
import TemplateList from "./components/TemplateList";
import CustomizationForm from "./components/CustomizationForm";
import CertificatePreview from "./components/CertificatePreview";
import templates from "./data/templates";
import initialFormData, { MAX_SIGNERS } from "./data/initialFormData";
import "./App.css";

function App() {
    const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0].id);
    const selectedTemplate = templates.find((template) => template.id === selectedTemplateId);
    const [formData, setFormData] = useState(initialFormData);

    /*  
     * DOCU: Selects a template and overwrites the primary and secondary colors with its defaults.  
     * @param {string} templateId - Id of the clicked template  
     *  
     */
    const handleSelectTemplate = (templateId) => {
        const template = templates.find((item) => item.id === templateId);

        if (!template) {
            return;
        }

        setSelectedTemplateId(templateId);
        setFormData((previous) => ({
            ...previous,
            primaryColor: template.primary,
            secondaryColor: template.accent
        }));
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
    };

    /*  
     * DOCU: Stores a temporary preview URL for the uploaded image and releases the previous one.  
     * @param {Event} event - Change event from a file input whose name matches a formData key  
     *  
     */
    const handleFileChange = (event) => {
        const { name, files } = event.target;
        const file = files[0];

        if (!file) {
            return;
        }

        if (formData[name]) {
            URL.revokeObjectURL(formData[name]);
        }

        const imageUrl = URL.createObjectURL(file);
        event.target.value = "";
        setFormData((previous) => ({ ...previous, [name]: imageUrl }));
    };

    /*  
     * DOCU: Updates one field of a signer and releases the old signature preview when the image changes.  
     * @param {number} signerId - Id of the signer to update  
     * @param {string} field - Signer key to change: "name", "role", or "signatureImage"  
     * @param {string} value - New value, or "" to clear the signature image  
     *  
     */
    const handleSignerChange = (signerId, field, value) => {
        if (field === "signatureImage") {
            const current = formData.signers.find((signer) => signer.id === signerId);

            if (current && current.signatureImage) {
                URL.revokeObjectURL(current.signatureImage);
            }
        }

        setFormData((previous) => ({
            ...previous,
            signers: previous.signers.map((signer) => (
                signer.id === signerId ? { ...signer, [field]: value } : signer
            ))
        }));
    };

    const handleAddSigner = () => {
        setFormData((previous) => {
            if (previous.signers.length >= MAX_SIGNERS) {
                return previous;
            }

            const nextId = Math.max(...previous.signers.map((signer) => signer.id)) + 1;
            const newSigner = { id: nextId, name: "", role: "", signatureImage: "" };

            return { ...previous, signers: [...previous.signers, newSigner] };
        });
    };

    const handleRemoveSigner = (signerId) => {
        const target = formData.signers.find((signer) => signer.id === signerId);

        if (target && target.signatureImage) {
            URL.revokeObjectURL(target.signatureImage);
        }

        setFormData((previous) => ({
            ...previous,
            signers: previous.signers.filter((signer) => signer.id !== signerId)
        }));
    };

    return (
        <div className="app">
            <Header />
            <main>
                <h1 className="visually-hidden">Generate Professional Certificates in Seconds</h1>
                <div className="workspace">
                    <TemplateList
                        templates={templates}
                        selectedId={selectedTemplateId}
                        onSelect={handleSelectTemplate}
                    />
                    <CustomizationForm
                        formData={formData}
                        onChange={handleChange}
                        onFileChange={handleFileChange}
                        onSignerChange={handleSignerChange}
                        onAddSigner={handleAddSigner}
                        onRemoveSigner={handleRemoveSigner}
                    />
                    <CertificatePreview formData={formData} template={selectedTemplate} />
                </div>
            </main>
        </div>
    );
}

export default App;