function TemplateCard({ template, isSelected, onSelect }) {
    const cardClass = isSelected
        ? "template-card template-card--selected"
        : "template-card";

    return (
        <button
            type="button"
            className={cardClass}
            onClick={() => onSelect(template.id)}
            aria-pressed={isSelected}
            style={{ "--accent": template.accent, "--seal": template.seal }}
        >
            <span className="template-thumb" aria-hidden="true">
                <span className="template-sheet">
                    <span className="template-sheet-title">{template.title}</span>
                    <span className="template-sheet-name">Jane Doe</span>
                    <span className="template-sheet-line"></span>
                    <span className="template-sheet-line template-sheet-line--short"></span>
                    <span className="template-seal"></span>
                </span>
            </span>
            <span className="template-name">{template.name}</span>
        </button>
    );
}

export default TemplateCard;