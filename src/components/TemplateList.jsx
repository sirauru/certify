import { useState } from "react";
import { ChevronDown, Hexagon, LayoutGrid, Settings } from "lucide-react";
import TemplateCard from "./TemplateCard";
import AssetPanel from "./AssetPanel";
import SettingsPanel from "./SettingsPanel";
import "./TemplateList.css";

const TITLES = { templates: "Templates", assets: "Assets", settings: "Settings" };

const TOOLS = [
    { tool: "templates", label: "Template gallery", Icon: LayoutGrid },
    { tool: "assets", label: "Assets", Icon: Hexagon },
    { tool: "settings", label: "Settings", Icon: Settings }
];

function TemplateList({
    templates,
    selectedId,
    onSelect,
    activeTool,
    onAddTemplatePage,
    canAddPage,
    onToolChange,
    onAddAsset,
    isAssetsFull,
    assetColors
}) {
    const [isOpen, setIsOpen] = useState(false);
    const title = TITLES[activeTool];
    const selected = templates.find((template) => template.id === selectedId);
    const toggleLabel = activeTool === "templates" && selected ? `${title} · ${selected.name}` : title;

    const handleSelect = (templateId) => {
        onSelect(templateId);
        setIsOpen(false);
    };

    const handleAddAsset = (assetId) => {
        onAddAsset(assetId);
        setIsOpen(false);
    };

    const cards = templates.map((template) => (
        <li key={template.id}>
            <TemplateCard
                template={template}
                isSelected={template.id === selectedId}
                onSelect={handleSelect}
                onAddPage={onAddTemplatePage}
                canAddPage={canAddPage}
            />
        </li>
    ));

    const railButtons = TOOLS.map(({ tool, label, Icon }) => (
        <button
            key={tool}
            type="button"
            className={activeTool === tool ? "rail-button rail-button--active" : "rail-button"}
            aria-label={label}
            aria-pressed={activeTool === tool}
            onClick={() => onToolChange(tool)}
        >
            <Icon size={16} aria-hidden="true" />
        </button>
    ));

    let body = <ul className="template-list">{cards}</ul>;

    if (activeTool === "assets") {
        body = <AssetPanel onAddAsset={handleAddAsset} isFull={isAssetsFull} colors={assetColors} />;
    } else if (activeTool === "settings") {
        body = <SettingsPanel />;
    }

    return (
        <aside className={isOpen ? "panel template-panel" : "panel template-panel template-panel--collapsed"} aria-label={title}>
            <h2 className="panel-title">{title}</h2>
            <button
                type="button"
                className="template-toggle"
                aria-expanded={isOpen}
                aria-controls="template-body"
                onClick={() => setIsOpen((previous) => !previous)}
            >
                <span>{toggleLabel}</span>
                <ChevronDown size={18} aria-hidden="true" />
            </button>
            <div id="template-body" className="template-body">
                <nav className="template-rail" aria-label="Sidebar tools">{railButtons}</nav>
                {body}
            </div>
        </aside>
    );
}

export default TemplateList;