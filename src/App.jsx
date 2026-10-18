import { useRef, useState } from "react";
import Header from "./components/Header";
import TemplateList from "./components/TemplateList";
import CustomizationForm from "./components/CustomizationForm";
import CertificatePreview from "./components/CertificatePreview";
import CanvasEditor from "./components/CanvasEditor";
import PropertiesPanel from "./components/PropertiesPanel";
import templates from "./data/templates";
import initialFormData, { MAX_SIGNERS } from "./data/initialFormData";
import getDefaultElements from "./data/defaultLayout";
import exportCertificatePdf from "./utils/exportPdf";
import applyLayerOrder from "./utils/layerOrder";
import "./App.css";

const MAX_CUSTOM_ELEMENTS = 20;

function App() {
    const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0].id);
    const selectedTemplate = templates.find((template) => template.id === selectedTemplateId);
    const [formData, setFormData] = useState(initialFormData);
    const [isExporting, setIsExporting] = useState(false);
    const [exportError, setExportError] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [selectedElementId, setSelectedElementId] = useState(null);
    const [layoutOverrides, setLayoutOverrides] = useState({});
    const [layerOrder, setLayerOrder] = useState([]);
    const [isBorderVisible, setIsBorderVisible] = useState(true);
    const [customElements, setCustomElements] = useState([]);
    const customCountRef = useRef({});
    const certificateRef = useRef(null);
    const isCustomFull = customElements.length >= MAX_CUSTOM_ELEMENTS;
    const elements = applyLayerOrder(
        [
            ...getDefaultElements(formData).map((element) => (
                layoutOverrides[element.id] ? { ...element, ...layoutOverrides[element.id] } : element
            )),
            ...customElements
        ],
        layerOrder
    );

    /*  
     * DOCU: Selects a template and overwrites the certificate type, heading, intro sentence, and colors with its defaults. 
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
            certificateType: template.certificateType,
            heading: template.heading,
            introText: "",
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

    /*  
     * DOCU: Exports the current certificate as a PDF named after the recipient.  
     * Sets an error message instead of throwing so the screen stays usable.  
     *  
     */
    const handleDownloadPdf = async () => {
        const recipientSlug = (formData.recipientName || "certificate")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        setExportError("");
        setIsExporting(true);

        try {
            await exportCertificatePdf(certificateRef.current, `${recipientSlug || "certificate"}.pdf`);
        } catch (error) {
            console.error(error);
            setExportError("Could not create the PDF. Please try again.");
        } finally {
            setIsExporting(false);
        }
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

    /*  
     * DOCU: Adds a new element on top of the certificate and selects it.  
     * @param {string} kind - Counter key used for the id and the label number, such as "text" or "line"  
     * @param {string} label - Name shown in the layer stack, followed by the counter  
     * @param {object} details - Values for this kind of element: type plus text, src, or shape settings  
     *  
     */
    const addCustomElement = (kind, label, details) => {
        if (isCustomFull) {
            return;
        }

        const count = (customCountRef.current[kind] || 0) + 1;
        const element = {
            id: `custom-${kind}-${count}`,
            custom: true,
            label: `${label} ${count}`,
            x: 35,
            y: 42,
            w: 30,
            ...details
        };

        customCountRef.current[kind] = count;
        setCustomElements((previous) => [...previous, element]);
        setSelectedElementId(element.id);
    };

    const handleAddText = () => {
        addCustomElement("text", "Text", {
            type: "text",
            variant: "custom",
            field: "custom",
            text: "New text",
            x: 30,
            w: 40
        });
    };

    const handleAddImage = (file) => {
        if (isCustomFull) {
            return;
        }

        addCustomElement("image", "Image", { type: "image", src: URL.createObjectURL(file), x: 40, y: 35, w: 20 });
    };

    const handleAddShape = (shape) => {
        const presets = {
            rectangle: { label: "Rectangle", w: 25, h: 15 },
            ellipse: { label: "Circle", w: 12, h: 17 },
            line: { label: "Line", w: 30, h: 0.6 }
        };
        const preset = presets[shape];

        addCustomElement(shape, preset.label, {
            type: "shape",
            shape,
            fill: formData.secondaryColor,
            w: preset.w,
            h: preset.h,
            x: 35,
            y: 40
        });
    };

    /*  
     * DOCU: Removes an element. Built-in elements are hidden instead. 
     * @param {string} elementId - Id of the element to delete or hide  
     *  
     */
    const handleDeleteElement = (elementId) => {
        const target = elements.find((element) => element.id === elementId);

        if (!target) {
            return;
        }

        if (!target.custom) {
            handleUpdateElement(elementId, { hidden: true });
            return;
        }

        if (target.type === "image" && target.src) {
            URL.revokeObjectURL(target.src);
        }

        setCustomElements((previous) => previous.filter((element) => element.id !== elementId));
        setLayerOrder((previous) => previous.filter((id) => id !== elementId));
        setSelectedElementId((previous) => (previous === elementId ? null : previous));
    };

    const handleOpenEditor = () => {
        setIsEditing(true);
    };

    const handleCloseEditor = () => {
        setIsEditing(false);
        setSelectedElementId(null);
    };

    /*  
     * DOCU: Saves changed values for one element. Added elements are updated directly, built-in ones keep their changes as overrides on top of the defaults.  
     * @param {string} elementId - Id of the element that changed  
     * @param {object} changes - Values to merge: x, y, w, h, scale in percent or a multiplier, plus text formatting, hidden, fill, or text  
     *  
     */
    const handleUpdateElement = (elementId, changes) => {
        if (customElements.some((element) => element.id === elementId)) {
            setCustomElements((previous) => previous.map((element) => (
                element.id === elementId ? { ...element, ...changes } : element
            )));
            return;
        }

        setLayoutOverrides((previous) => ({
            ...previous,
            [elementId]: { ...previous[elementId], ...changes }
        }));
    };

    const handleResetLayout = () => {
        setLayoutOverrides({});
        setLayerOrder([]);
        setIsBorderVisible(true);
    };

    /*  
     * DOCU: Moves an element one step toward the front or the back of the stack.  
     * @param {string} elementId - Id of the element to move  
     * @param {number} direction - 1 to bring forward, -1 to send backward  
     *  
     */
    const handleMoveLayer = (elementId, direction) => {
        const ids = elements.map((element) => element.id);
        const index = ids.indexOf(elementId);
        const target = index + direction;

        if (index === -1 || target < 0 || target >= ids.length) {
            return;
        }

        [ids[index], ids[target]] = [ids[target], ids[index]];
        setLayerOrder(ids);
    };

    /*  
     * DOCU: Saves text typed directly on the canvas. Built-in text goes into the matching form field, text boxes added keep their own text.  
     * @param {string} field - formData key of the edited text, "intro" for the sentence above the recipient, or "custom" for an added text box  
     * @param {string} value - New text, or "" to bring back the sample text  
     * @param {string} elementId - Id of the edited element, used for added text boxes  
     *  
     */
    const handleEditText = (field, value, elementId) => {
        if (field === "custom") {
            handleUpdateElement(elementId, { text: value });
            return;
        }

        const key = field === "intro" ? "introText" : field;

        setFormData((previous) => ({ ...previous, [key]: value }));
    };

    const workspaceClass = isEditing ? "workspace workspace--editor" : "workspace";

    return (
        <div className="app">
            <Header />
            <main>
                <h1 className="visually-hidden">Generate Professional Certificates in Seconds</h1>
                <div className={workspaceClass}>
                    <TemplateList
                        templates={templates}
                        selectedId={selectedTemplateId}
                        onSelect={handleSelectTemplate}
                    />
                    {isEditing ? (
                        <>
                            <CanvasEditor
                                formData={formData}
                                template={selectedTemplate}
                                elements={elements}
                                certificateRef={certificateRef}
                                selectedId={selectedElementId}
                                onSelect={setSelectedElementId}
                                onUpdateElement={handleUpdateElement}
                                onEditText={handleEditText}
                                isBorderVisible={isBorderVisible}
                                onDeleteElement={handleDeleteElement}
                                onAddText={handleAddText}
                                onAddImage={handleAddImage}
                                onAddShape={handleAddShape}
                                isCustomFull={isCustomFull}
                                onClose={handleCloseEditor}
                                onDownloadPdf={handleDownloadPdf}
                                isExporting={isExporting}
                                exportError={exportError}
                            />
                            <PropertiesPanel
                                elements={elements}
                                selectedId={selectedElementId}
                                onSelect={setSelectedElementId}
                                onUpdateElement={handleUpdateElement}
                                onMoveLayer={handleMoveLayer}
                                onDeleteElement={handleDeleteElement}
                                isBorderVisible={isBorderVisible}
                                onToggleBorder={() => setIsBorderVisible((previous) => !previous)}
                                onResetLayout={handleResetLayout}
                            />
                        </>
                    ) : (
                        <>
                            <CustomizationForm
                                formData={formData}
                                template={selectedTemplate}
                                onChange={handleChange}
                                onFileChange={handleFileChange}
                                onSignerChange={handleSignerChange}
                                onAddSigner={handleAddSigner}
                                onRemoveSigner={handleRemoveSigner}
                                onDownloadPdf={handleDownloadPdf}
                                isExporting={isExporting}
                                exportError={exportError}
                                onEditLayout={handleOpenEditor}
                            />
                            <CertificatePreview
                                formData={formData}
                                template={selectedTemplate}
                                elements={elements}
                                certificateRef={certificateRef}
                                showBorder={isBorderVisible}
                            />
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;