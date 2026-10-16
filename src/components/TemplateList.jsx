import { Hexagon, LayoutGrid, Settings } from "lucide-react";
import TemplateCard from "./TemplateCard";
import "./TemplateList.css";

function TemplateList({ templates, selectedId, onSelect }) {
    const cards = templates.map((template) => (
        <li key={template.id}>
            <TemplateCard
                template={template}
                isSelected={template.id === selectedId}
                onSelect={onSelect}
            />
        </li>
    ));

    return (
        <aside className="panel template-panel" aria-label="Templates">
            <h2 className="panel-title">Templates</h2>
            <div className="template-body">
                <nav className="template-rail" aria-label="Template tools">
                    <button type="button" className="rail-button rail-button--active" aria-label="Template gallery">
                        <LayoutGrid size={16} aria-hidden="true" />
                    </button>
                    <button type="button" className="rail-button" aria-label="Elements">
                        <Hexagon size={16} aria-hidden="true" />
                    </button>
                    <button type="button" className="rail-button" aria-label="Settings">
                        <Settings size={16} aria-hidden="true" />
                    </button>
                </nav>
                <ul className="template-list">{cards}</ul>
            </div>
        </aside>
    );
}

export default TemplateList;