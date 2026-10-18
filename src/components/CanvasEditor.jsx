import { ArrowLeft, Download, Link2, Mail } from "lucide-react";
import CertificateView from "./CertificateView";
import TextToolbar from "./TextToolbar";
import AddElementBar from "./AddElementBar";
import "./CanvasEditor.css";

function CanvasEditor({
    formData,
    template,
    elements,
    certificateRef,
    selectedId,
    onSelect,
    onUpdateElement,
    onEditText,
    onDeleteElement,
    onAddText,
    onAddImage,
    onAddShape,
    isCustomFull,
    isBorderVisible,
    onClose,
    onDownloadPdf,
    isExporting,
    exportError
}) {
    const selectedElement = elements.find((element) => element.id === selectedId);

    return (
        <section className="panel canvas-panel" aria-label="Canvas editor">
            <div className="canvas-header">
                <h2 className="panel-title">Canvas Editor</h2>
                <button type="button" className="link-button" onClick={onClose}>
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Back to Form</span>
                </button>
            </div>

            <AddElementBar
                onAddText={onAddText}
                onAddImage={onAddImage}
                onAddShape={onAddShape}
                isFull={isCustomFull}
            />

            <TextToolbar
                element={selectedElement}
                primaryColor={formData.primaryColor}
                onUpdateElement={onUpdateElement}
            />

            <CertificateView
                formData={formData}
                template={template}
                elements={elements}
                certificateRef={certificateRef}
                isEditing={true}
                selectedId={selectedId}
                onSelect={onSelect}
                onUpdate={onUpdateElement}
                onEditText={onEditText}
                showBorder={isBorderVisible}
                onDelete={onDeleteElement}
            />

            <div className="form-actions canvas-actions">
                <button
                    type="button"
                    className="link-button"
                    onClick={onDownloadPdf}
                    disabled={isExporting}
                >
                    <Download size={14} aria-hidden="true" />
                    <span>{isExporting ? "Preparing PDF..." : "Download PDF"}</span>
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
            {exportError && <p className="form-error" role="alert">{exportError}</p>}
        </section>
    );
}

export default CanvasEditor;