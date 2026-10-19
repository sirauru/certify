import { Hexagon, LayoutGrid, Settings } from "lucide-react";
import TemplateCard from "./TemplateCard";
import AssetPanel from "./AssetPanel";
import "./TemplateList.css";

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
    const isAssets = activeTool === "assets";
    const title = isAssets ? "Assets" : "Templates";

    const cards = templates.map((template) => (
        <li key={template.id}>
            <TemplateCard
                template={template}
                isSelected={template.id === selectedId}
                onAddPage={onAddTemplatePage}
                canAddPage={canAddPage}
                onSelect={onSelect}
            />
        </li>
    ));

    return (
        <aside className="panel template-panel" aria-label={title}>
            <h2 className="panel-title">{title}</h2>
            <div className="template-body">
                <nav className="template-rail" aria-label="Sidebar tools">
                    <button
                        type="button"
                        className={isAssets ? "rail-button" : "rail-button rail-button--active"}
                        aria-label="Template gallery"
                        aria-pressed={!isAssets}
                        onClick={() => onToolChange("templates")}
                    >
                        <LayoutGrid size={16} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className={isAssets ? "rail-button rail-button--active" : "rail-button"}
                        aria-label="Assets"
                        aria-pressed={isAssets}
                        onClick={() => onToolChange("assets")}
                    >
                        <Hexagon size={16} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className="rail-button"
                        aria-label="Settings (coming soon)"
                        title="Settings (coming soon)"
                        disabled
                    >
                        <Settings size={16} aria-hidden="true" />
                    </button>
                </nav>
                {isAssets ? (
                    <AssetPanel onAddAsset={onAddAsset} isFull={isAssetsFull} colors={assetColors} />
                ) : (
                    <ul className="template-list">{cards}</ul>
                )}
            </div>
        </aside>
    );
}

export default TemplateList;