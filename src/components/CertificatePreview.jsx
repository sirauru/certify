import { useEffect, useRef } from "react";
import { ChevronDown, ChevronUp, Copy, Move, Plus, Trash2 } from "lucide-react";
import CertificateView from "./CertificateView";
import getPageElements from "../utils/pageElements";
import templates from "../data/templates";
import "./CertificatePreview.css";

function CertificatePreview({
    pages,
    activePageId,
    maxPages,
    onSelectPage,
    onDuplicatePage,
    onDeletePage,
    onMovePage,
    onEditPage,
    onAddPage
}) {
    const cardRefs = useRef({});
    const isFull = pages.length >= maxPages;

    useEffect(() => {
        const card = cardRefs.current[activePageId];

        if (card) {
            card.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
    }, [activePageId, pages.length]);

    const cards = pages.map((page, index) => {
        const isActive = page.id === activePageId;
        const recipient = page.formData.recipientName;
        const title = recipient ? `Page ${index + 1} · ${recipient}` : `Page ${index + 1}`;

        return (
            <li
                key={page.id}
                ref={(node) => {
                    cardRefs.current[page.id] = node;
                }}
                className={isActive ? "page-card page-card--active" : "page-card"}
                aria-current={isActive ? "true" : undefined}
            >
                <div className="page-card-header">
                    <button
                        type="button"
                        className="page-card-title"
                        onClick={() => onSelectPage(page.id)}
                    >
                        {title}
                    </button>
                    <div className="page-card-actions">
                        <button
                            type="button"
                            className="page-icon"
                            onClick={() => onMovePage(page.id, -1)}
                            disabled={index === 0}
                            aria-label={`Move page ${index + 1} up`}
                        >
                            <ChevronUp size={14} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="page-icon"
                            onClick={() => onMovePage(page.id, 1)}
                            disabled={index === pages.length - 1}
                            aria-label={`Move page ${index + 1} down`}
                        >
                            <ChevronDown size={14} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="page-icon"
                            onClick={() => onEditPage(page.id)}
                            aria-label={`Edit layout of page ${index + 1}`}
                            title="Edit layout"
                        >
                            <Move size={14} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="page-icon"
                            onClick={() => onDuplicatePage(page.id)}
                            disabled={isFull}
                            aria-label={`Duplicate page ${index + 1}`}
                        >
                            <Copy size={14} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="page-icon"
                            onClick={() => onDeletePage(page.id)}
                            disabled={pages.length <= 1}
                            aria-label={`Delete page ${index + 1}`}
                        >
                            <Trash2 size={14} aria-hidden="true" />
                        </button>
                    </div>
                </div>
                <div onClick={() => onSelectPage(page.id)}>
                    <CertificateView
                        formData={page.formData}
                        template={templates.find((template) => template.id === page.templateId)}
                        elements={getPageElements(page)}
                        isEditing={false}
                        showBorder={page.isBorderVisible}
                        verifyCode={page.verifyCode}
                    />
                </div>
            </li>
        );
    });

    return (
        <section className="panel preview-panel" aria-label="Live preview">
            <h2 className="panel-title">Live Preview</h2>
            <ul className="page-list">{cards}</ul>
            <button
                type="button"
                className="add-page-button"
                onClick={() => onAddPage()}
                disabled={isFull}
            >
                <Plus size={14} aria-hidden="true" />
                <span>{isFull ? "Page limit reached" : "Add page"}</span>
            </button>
        </section>
    );
}

export default CertificatePreview;