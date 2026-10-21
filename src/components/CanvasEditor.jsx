import { ArrowLeft, Download, Link2, Redo2, Undo2 } from "lucide-react";
import { BORDER_ID } from "../data/defaultLayout";
import CertificateView from "./CertificateView";
import TextToolbar from "./TextToolbar";
import AddElementBar from "./AddElementBar";
import PageTabs from "./PageTabs";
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
    onUndo,
    onRedo,
    canUndo,
    canRedo,
    onDownloadPdf,
    isExporting,
    exportError,
    pages,
    activePageId,
    maxPages,
    onSelectPage,
    onAddPage,
    onDuplicatePage,
    onDeletePage,
    onDownloadAll,
    uploadError,
    onShare,
    shareMessage,
    onAddQr,
    hasQr,
    verifyCode
}) {
    const selectedElement = elements.find((element) => element.id === selectedId);
    const pageCount = pages.length;

    return (
        <section className="panel canvas-panel" aria-label="Canvas editor">
            <div className="canvas-header">
                <h2 className="panel-title">Canvas Editor</h2>
                <div className="canvas-header-actions">
                    <button
                        type="button"
                        className="toolbar-button"
                        onClick={onUndo}
                        disabled={!canUndo}
                        aria-label="Undo (Ctrl+Z)"
                        title="Undo (Ctrl+Z)"
                    >
                        <Undo2 size={14} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className="toolbar-button"
                        onClick={onRedo}
                        disabled={!canRedo}
                        aria-label="Redo (Ctrl+Y)"
                        title="Redo (Ctrl+Y)"
                    >
                        <Redo2 size={14} aria-hidden="true" />
                    </button>
                    <button type="button" className="link-button" onClick={onClose}>
                        <ArrowLeft size={14} aria-hidden="true" />
                        <span>Back to Form</span>
                    </button>
                </div>
            </div>

            <PageTabs
                pages={pages}
                activePageId={activePageId}
                maxPages={maxPages}
                onSelectPage={onSelectPage}
                onAddPage={onAddPage}
                onDuplicatePage={onDuplicatePage}
                onDeletePage={onDeletePage}
            />

            <AddElementBar
                onAddText={onAddText}
                onAddImage={onAddImage}
                onAddShape={onAddShape}
                onAddQr={onAddQr}
                hasQr={hasQr}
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
                isBorderSelected={selectedId === BORDER_ID}
                onDelete={onDeleteElement}
                verifyCode={verifyCode}
            />

            <div className="form-actions canvas-actions">
                <button
                    type="button"
                    className="link-button"
                    onClick={onDownloadPdf}
                    disabled={isExporting}
                >
                    <Download size={14} aria-hidden="true" />
                    <span>{isExporting ? "Preparing PDF..." : pageCount > 1 ? "Download This Page" : "Download PDF"}</span>
                </button>
                <button type="button" className="link-button" onClick={onShare}>
                    <Link2 size={14} aria-hidden="true" />
                    <span>Share via Link</span>
                </button>
                {pageCount > 1 && (
                    <button type="button" className="link-button" onClick={onDownloadAll} disabled={isExporting}>
                        <Download size={14} aria-hidden="true" />
                        <span>{isExporting ? "Preparing PDF..." : `Download All (${pageCount})`}</span>
                    </button>
                )}
            </div>
            {shareMessage && <p className="form-notice" role="status">{shareMessage}</p>}
            {uploadError && <p className="form-error" role="alert">{uploadError}</p>}
            {exportError && <p className="form-error" role="alert">{exportError}</p>}
        </section>
    );
}

export default CanvasEditor;