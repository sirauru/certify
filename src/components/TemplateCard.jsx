import { useMemo } from "react";
import { Plus } from "lucide-react";
import CertificateView from "./CertificateView";
import { createPage } from "../data/pages";
import getPageElements from "../utils/pageElements";

function TemplateCard({ template, isSelected, onSelect, onAddPage, canAddPage }) {
    const cardClass = isSelected
        ? "template-card template-card--selected"
        : "template-card";

    const sample = useMemo(() => {
        const page = createPage(0, template);

        return { formData: page.formData, elements: getPageElements(page) };
    }, [template]);

    return (
        <div className="template-card-wrap">
            <div className={cardClass}>
                <div className="template-thumb" aria-hidden="true">
                    <CertificateView
                        formData={sample.formData}
                        template={template}
                        elements={sample.elements}
                        isEditing={false}
                        bare
                    />
                </div>
                <span className="template-name">{template.name}</span>
                <button
                    type="button"
                    className="template-card-hit"
                    onClick={() => onSelect(template.id)}
                    aria-pressed={isSelected}
                    aria-label={`Use the ${template.name} template`}
                ></button>
            </div>
            <button
                type="button"
                className="template-add"
                onClick={() => onAddPage(template.id)}
                disabled={!canAddPage}
                aria-label={`Add ${template.name} as a new page`}
                title="Add as new page"
            >
                <Plus size={14} aria-hidden="true" />
            </button>
        </div>
    );
}

export default TemplateCard;