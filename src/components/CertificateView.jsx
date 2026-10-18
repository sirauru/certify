import CertificateElement from "./CertificateElement";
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
    showBorder = true
}) {
    const certificateStyle = {
        "--cert-primary": formData.primaryColor,
        "--cert-secondary": formData.secondaryColor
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
        />
    ));

    return (
        <div className="preview-frame">
            <article
                ref={certificateRef}
                className="certificate"
                style={certificateStyle}
                data-template={template.id}
                onClick={handleBackgroundClick}
            >
                {showBorder && <div className="certificate-frame" aria-hidden="true"></div>}
                {elementNodes}
            </article>
        </div>
    );
}

export default CertificateView;