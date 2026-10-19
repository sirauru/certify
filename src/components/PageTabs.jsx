import { Copy, Plus, Trash2 } from "lucide-react";
import "./PageTabs.css";

function PageTabs({
    pages,
    activePageId,
    maxPages,
    onSelectPage,
    onAddPage,
    onDuplicatePage,
    onDeletePage
}) {
    const isFull = pages.length >= maxPages;

    const tabs = pages.map((page, index) => (
        <button
            key={page.id}
            type="button"
            className={page.id === activePageId ? "toolbar-button toolbar-button--active" : "toolbar-button"}
            aria-label={`Page ${index + 1}`}
            aria-pressed={page.id === activePageId}
            onClick={() => onSelectPage(page.id)}
        >
            {index + 1}
        </button>
    ));

    return (
        <div className="page-tabs" role="group" aria-label="Pages">
            <span className="add-bar-label">Pages</span>
            {tabs}
            <button
                type="button"
                className="toolbar-button"
                onClick={() => onAddPage()}
                disabled={isFull}
                aria-label="Add page"
                title="Add page"
            >
                <Plus size={14} aria-hidden="true" />
            </button>
            <button
                type="button"
                className="toolbar-button"
                onClick={() => onDuplicatePage(activePageId)}
                disabled={isFull}
                aria-label="Duplicate this page"
                title="Duplicate this page"
            >
                <Copy size={14} aria-hidden="true" />
            </button>
            <button
                type="button"
                className="toolbar-button"
                onClick={() => onDeletePage(activePageId)}
                disabled={pages.length <= 1}
                aria-label="Delete this page"
                title="Delete this page"
            >
                <Trash2 size={14} aria-hidden="true" />
            </button>
        </div>
    );
}

export default PageTabs;