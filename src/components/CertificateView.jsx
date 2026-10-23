import CertificateElement from "./CertificateElement";
import { BORDER_ID } from "../data/defaultLayout";
import useSettings from "../hooks/useSettings";
import "./CertificateView.css";

function CertificateView({
    formData,
    template,
    elements,
    certificateRef,
    isEditing,
    selectedId,
    onSelect,
    onUpdate,
    onEditText,
    onDelete,
    showBorder = true,
    isBorderSelected = false,
    bare = false,
    verifyCode = ""
}) {
    const { settings } = useSettings();
    const certificateStyle = {
        "--cert-primary": formData.primaryColor,
        "--cert-secondary": formData.secondaryColor
    };

    const handleBorderClick = (event) => {
        event.stopPropagation();
        onSelect(BORDER_ID);
    };

    const handleBackgroundClick = () => {
        if (isEditing) {
            onSelect(null);
        }
    };

    const elementNodes = elements.filter((element) => !element.hidden).map((element) => (
        <CertificateElement
            key={element.id}
            element={element}
            formData={formData}
            isEditing={isEditing}
            isSelected={element.id === selectedId}
            onSelect={onSelect}
            onUpdate={onUpdate}
            onEditText={onEditText}
            onDelete={onDelete}
            template={template}
            verifyCode={verifyCode}
        />
    ));

    return (
        <div className={bare ? "preview-frame preview-frame--bare" : "preview-frame"}>
            <article
                ref={certificateRef}
                className="certificate"
                style={certificateStyle}
                data-template={template.id}
                onClick={handleBackgroundClick}
            >
                {showBorder && <div className="certificate-frame" aria-hidden="true"></div>}
                {showBorder && isEditing && (
                    <div className="frame-hit editor-only" aria-hidden="true">
                        <div className="frame-hit-strip frame-hit-strip--top" onClick={handleBorderClick}></div>
                        <div className="frame-hit-strip frame-hit-strip--right" onClick={handleBorderClick}></div>
                        <div className="frame-hit-strip frame-hit-strip--bottom" onClick={handleBorderClick}></div>
                        <div className="frame-hit-strip frame-hit-strip--left" onClick={handleBorderClick}></div>
                    </div>
                )}
                {showBorder && isBorderSelected && (
                    <div className="frame-highlight editor-only" aria-hidden="true"></div>
                )}
                {isEditing && settings.showGrid && (
                    <div
                        className="editor-grid editor-only"
                        style={{ "--grid-step": settings.snap || 5 }}
                        aria-hidden="true"
                    ></div>
                )}
                {elementNodes}
            </article>
        </div>
    );
}

export default CertificateView;